from fastapi import FastAPI, Depends, HTTPException
import asyncpg
from typing import AsyncGenerator

# Импортируем lifespan и зависимость для получения соединения
from database import lifespan, get_db_connection

# Создаем приложение FastAPI и передаем ему lifespan менеджер
app = FastAPI(lifespan=lifespan)

@app.get("/")
async def root():
    return {"message": "API работает"}

@app.get("/test-db")
async def test_db_connection(
    # Внедряем зависимость: FastAPI вызовет get_db_connection
    # и передаст соединение в переменную 'db'
    db: asyncpg.Connection = Depends(get_db_connection)
):
    """
    Этот маршрут проверяет соединение с базой данных,
    получая текущее время от сервера PostgreSQL.
    """
    try:
        # Используем соединение из пула для выполнения запроса
        current_time = await db.fetchval("SELECT NOW()")
        return {"db_connection": "successful", "current_time": current_time}
    except asyncpg.PostgresError as e:
        # Если произошла ошибка на уровне базы данных
        raise HTTPException(status_code=500, detail=f"Ошибка базы данных: {e}")
    except Exception as e:
        # Для любых других непредвиденных ошибок
        raise HTTPException(status_code=500, detail=f"Внутренняя ошибка сервера: {e}")

# Сюда вы можете добавить остальные ваши маршруты (endpoints),
# используя тот же паттерн с Depends(get_db_connection)
# для всех операций с базой данных.

# Пример другого маршрута:
# @app.get("/users/{user_id}")
# async def get_user(user_id: int, db: asyncpg.Connection = Depends(get_db_connection)):
#     user = await db.fetchrow("SELECT * FROM users WHERE id = $1", user_id)
#     if not user:
#         raise HTTPException(status_code=404, detail="Пользователь не найден")
#     return user
