import os
import asyncpg
from contextlib import asynccontextmanager
from fastapi import FastAPI
from dotenv import load_dotenv

# Загружаем переменные окружения из .env файла
load_dotenv()

# Глобальная переменная для хранения пула соединений
pool = None

async def create_pool():
    """Создает пул соединений при старте приложения."""
    global pool
    db_url = os.getenv("ASYNC_DATABASE_URL")
    if not db_url:
        raise ValueError("Переменная окружения ASYNC_DATABASE_URL не установлена.")
    
    # Создаем пул с мин/макс количеством соединений
    pool = await asyncpg.create_pool(dsn=db_url, min_size=1, max_size=10)
    print("Пул соединений с базой данных успешно создан.")

async def close_pool():
    """Закрывает пул соединений при остановке приложения."""
    global pool
    if pool:
        await pool.close()
        print("Пул соединений с базой данных закрыт.")

@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Контекстный менеджер lifespan для управления пулом соединений
    в течение жизненного цикла FastAPI приложения.
    """
    await create_pool()
    yield
    await close_pool()

async def get_db_connection():
    """
    Зависимость (dependency) для получения соединения из пула.
    Она гарантирует, что соединение будет автоматически
    возвращено в пул после того, как запрос будет обработан.
    """
    if not pool:
        raise RuntimeError("Пул соединений не был инициализирован.")
    
    async with pool.acquire() as connection:
        yield connection
