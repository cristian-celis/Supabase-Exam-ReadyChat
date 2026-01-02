
'use client'

import { deleteTodo, toggleTodo } from './todo-actions'
import { Trash2 } from 'lucide-react'

// Define the shape of a Todo item
interface Todo {
    id: string
    title: string
    is_complete: boolean
}

export default function TodoItem({ todo }: { todo: Todo }) {
    return (
        <div className="flex items-center justify-between p-4 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    checked={todo.is_complete}
                    onChange={async () => {
                        await toggleTodo(todo.id, !todo.is_complete)
                    }}
                    className="w-5 h-5 rounded border-gray-300 text-green-600 focus:ring-green-500 cursor-pointer"
                />
                <span className={`${todo.is_complete ? 'line-through text-gray-500' : ''}`}>
                    {todo.title}
                </span>
            </div>
            <button
                onClick={async () => {
                    await deleteTodo(todo.id)
                }}
                className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20"
            >
                <Trash2 size={18} />
            </button>
        </div>
    )
}
