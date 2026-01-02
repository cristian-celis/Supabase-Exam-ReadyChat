
'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
    const supabase = createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) {
        console.error('Login Error:', error)
        return redirect(`/auth?error=${encodeURIComponent(error.message)}`)
    }

    revalidatePath('/', 'layout')
    redirect('/')
}

export async function signup(formData: FormData) {
    const supabase = createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const { error, data } = await supabase.auth.signUp({
        email,
        password,
    })

    if (error) {
        console.error('Signup Error:', error)
        return redirect(`/auth?error=${encodeURIComponent(error.message)}`)
    }

    // Check if session is missing (implies email confirmation required)
    if (!data.session) {
        return redirect(`/auth?message=${encodeURIComponent('Please check your email to confirm your account.')}`)
    }

    revalidatePath('/', 'layout')
    redirect('/')
}
