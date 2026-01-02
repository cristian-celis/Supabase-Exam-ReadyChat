
-- Create the table
create table todos (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  is_complete boolean default false,
  user_id uuid default auth.uid() references auth.users,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table todos enable row level security;

-- Create Policies
-- 1. Users can view their own todos
create policy "Users can view their own todos" on todos
  for select using (auth.uid() = user_id);

-- 2. Users can insert their own todos
create policy "Users can insert their own todos" on todos
  for insert with check (auth.uid() = user_id);

-- 3. Users can update their own todos
create policy "Users can update their own todos" on todos
  for update using (auth.uid() = user_id);

-- 4. Users can delete their own todos
create policy "Users can delete their own todos" on todos
  for delete using (auth.uid() = user_id);
