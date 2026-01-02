
import { createClient } from '@/utils/supabase/server'
import AuthButton from './components/AuthButton'
import { addTodo } from './components/todo-actions'
import TodoItem from './components/TodoItem'

export default async function Home() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let todos: any[] = []
  if (user) {
    const { data } = await supabase.from('todos').select('*').order('created_at', { ascending: false })
    todos = data ?? []
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-8 sm:p-24 gap-8">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          Supabase Exam &nbsp;
          <code className="font-mono font-bold">ReadyChat</code>
        </p>
        <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
          <AuthButton />
        </div>
      </div>

      {user ? (
        <div className="w-full max-w-md flex flex-col gap-6 animate-in fade-in zoom-in duration-500">
          <div className="flex flex-col gap-2 text-center">
            <h1 className="text-3xl font-bold">Your Todos</h1>
            <p className="text-gray-500">Manage your tasks efficiently.</p>
          </div>

          <form action={addTodo} className="flex gap-2">
            <input
              name="title"
              className="flex-1 rounded-md px-4 py-2 bg-inherit border border-gray-300 dark:border-gray-700 text-black dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              placeholder="Add a new todo..."
              required
            />
            <button className="bg-green-700 text-white rounded-md px-6 py-2 hover:bg-green-600 transition-colors">
              Add
            </button>
          </form>

          <div className="flex flex-col gap-2">
            {todos?.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
            {todos.length === 0 && (
              <div className="text-center p-8 border border-dashed rounded-lg text-gray-400">
                <p>No todos yet. Add one above!</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 text-center mt-20 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <h2 className="text-4xl font-bold">Welcome to ReadyChat</h2>
          <p className="max-w-md text-gray-500">
            This is a Next.js application integrated with Supabase Authentication and Database.
            Please log in to start managing your todos.
          </p>
          <div className="mt-4">
            {/* The button in the header is enough */}
          </div>
        </div>
      )}
    </main>
  )
}
