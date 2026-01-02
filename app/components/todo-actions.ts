
'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addTodo(formData: FormData) {
    const supabase = createClient()
    const title = formData.get('title') as string

    if (!title) return

    const { error } = await supabase.from('todos').insert({ title })

    if (error) {
        console.error('Error adding todo:', error)
    }

    revalidatePath('/')
}

export async function deleteTodo(id: string) {
    const supabase = createClient()
    const { error } = await supabase.from('todos').delete().eq('id', id)

    if (error) {
        console.error('Error deleting todo:', error)
    }

    revalidatePath('/')
}

export async function toggleTodo(id: string, is_complete: boolean) {
    const supabase = createClient()
    const { error } = await supabase.from('todos').update({ is_complete }).eq('id', id)

    if (error) {
        console.error('Error updating todo:', error)
    }

    revalidatePath('/')
}
