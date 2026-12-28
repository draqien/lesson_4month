import { useEffect, useState } from 'react'
import classes from './TodoList.module.css'

const API = 'http://localhost:3000/todos'

const request = async (url, options) => {
    const response = await fetch(url, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    })
    if (!response.ok) throw new Error(`Ошибка ${response.status}`)
    return response.json()
}

export const TodoList = () => {
    const [todos, setTodos] = useState([])
    const [text, setText] = useState('')
    const [editingId, setEditingId] = useState(null)
    const [editingText, setEditingText] = useState('')

    const [error, setError] = useState('')

    useEffect(() => {
        request(API)
            .then(setTodos)
            .catch(() => setError('Не удалось загрузить задачи. Запущен ли json-server?'))
    }, [])

    const addTodo = async (event) => {
        event.preventDefault()
        const title = text.trim()
        if (!title) return

        try {
            const created = await request(API, {
                method: 'POST',
                body: JSON.stringify({ title }),
            })
            setTodos((prev) => [...prev, created])
            setText('')
            setError('')
        } catch {
            setError('Не удалось добавить задачу')
        }
    }

    const deleteTodo = async (id) => {
        try {
            await request(`${API}/${id}`, { method: 'DELETE' })
            setTodos((prev) => prev.filter((todo) => todo.id !== id))
            setError('')
        } catch {
            setError('Не удалось удалить задачу')
        }
    }

    const startEdit = (todo) => {
        setEditingId(todo.id)
        setEditingText(todo.title)
    }

    const cancelEdit = () => {
        setEditingId(null)
        setEditingText('')
    }

    const saveEdit = async (event) => {
        event.preventDefault()
        const title = editingText.trim()
        if (!title) return

        try {
            const updated = await request(`${API}/${editingId}`, {
                method: 'PATCH',
                body: JSON.stringify({ title }),
            })
            setTodos((prev) => prev.map((todo) => (todo.id === updated.id ? updated : todo)))
            cancelEdit()
            setError('')
        } catch {
            setError('Не удалось сохранить изменения')
        }
    }

    return (
        <div className={classes.container}>
            <h2 className={classes.heading}>Список дел</h2>

            <form className={classes.row} onSubmit={addTodo}>
                <input
                    className={classes.input}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Новая задача"
                />
                <button className={classes.button} type="submit">
                    Добавить
                </button>
            </form>

            {error && <p className={classes.error}>{error}</p>}

            {todos.length === 0 ? (
                <p className={classes.empty}>Задач пока нет</p>
            ) : (
                <ul className={classes.list}>
                    {todos.map((todo) => (
                        <li key={todo.id} className={classes.item}>
                            {editingId === todo.id ? (
                                <form className={classes.row} onSubmit={saveEdit}>
                                    <input
                                        className={classes.input}
                                        value={editingText}
                                        onChange={(e) => setEditingText(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Escape' && cancelEdit()}
                                        autoFocus
                                    />
                                    <button className={classes.button} type="submit">
                                        Сохранить
                                    </button>
                                    <button className={classes.button} type="button" onClick={cancelEdit}>
                                        Отмена
                                    </button>
                                </form>
                            ) : (
                                <div className={classes.row}>
                                    <span className={classes.title}>{todo.title}</span>
                                    <button className={classes.button} type="button" onClick={() => startEdit(todo)}>
                                        Изменить
                                    </button>
                                    <button className={classes.button} type="button" onClick={() => deleteTodo(todo.id)}>
                                        Удалить
                                    </button>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}