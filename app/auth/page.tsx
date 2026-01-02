
import { login, signup } from './actions'

export default function LoginPage({
    searchParams,
}: {
    searchParams: { message?: string; error?: string }
}) {
    return (
        <div className="flex-1 flex flex-col w-full px-8 sm:max-w-md justify-center gap-2 m-auto mt-20">
            <h1 className="text-2xl font-bold mb-4">Supabase Auth</h1>
            <form className="animate-in flex-1 flex flex-col w-full justify-center gap-2 text-foreground">
                <label className="text-md" htmlFor="email">
                    Email
                </label>
                <input
                    className="rounded-md px-4 py-2 bg-inherit border mb-6 text-black dark:text-white"
                    name="email"
                    placeholder="you@example.com"
                    required
                />
                <label className="text-md" htmlFor="password">
                    Password
                </label>
                <input
                    className="rounded-md px-4 py-2 bg-inherit border mb-6 text-black dark:text-white"
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    required
                />
                <button
                    formAction={login}
                    className="bg-green-700 hover:bg-green-600 text-white rounded-md px-4 py-2 text-foreground mb-2"
                >
                    Sign In
                </button>
                <button
                    formAction={signup}
                    className="border border-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md px-4 py-2 text-foreground mb-2"
                >
                    Sign Up
                </button>
                {searchParams?.error && (
                    <p className="mt-4 p-4 bg-red-100 text-red-900 border border-red-300 rounded text-center">
                        {searchParams.error}
                    </p>
                )}
                {searchParams?.message && (
                    <p className="mt-4 p-4 bg-blue-100 text-blue-900 border border-blue-300 rounded text-center">
                        {searchParams.message}
                    </p>
                )}
            </form>
        </div>
    )
}
