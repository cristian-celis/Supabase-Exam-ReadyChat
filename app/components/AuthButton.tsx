
import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default async function AuthButton() {
    const supabase = createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    const signOut = async () => {
        'use server'
        const supabase = createClient()
        await supabase.auth.signOut()
        return redirect('/auth')
    }

    return user ? (
        <div className="flex items-center gap-4 text-sm">
            <span className="opacity-75">Hey, {user.email}!</span>
            <form action={signOut}>
                <button className="py-2 px-4 rounded-md no-underline bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700">
                    Logout
                </button>
            </form>
        </div>
    ) : (
        <Link
            href="/auth"
            className="py-2 px-3 flex rounded-md no-underline bg-green-700 text-white hover:bg-green-600"
        >
            Login
        </Link>
    )
}
