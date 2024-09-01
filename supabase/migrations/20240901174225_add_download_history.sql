CREATE TABLE IF NOT EXISTS download_history(
    id SERIAL PRIMARY KEY,
    user_id uuid references auth.users not null,
    generation_public_id uuid references generation_history(public_id) not null,
    status VARCHAR(80) not null default 'SUCCESS',
    dt_created timestamp with time zone default timezone('utc'::text, now())
);

alter table download_history enable row level security;
create policy "Can only view own history data." on download_history for select using (auth.uid() = user_id);
create policy "Can update own user data." on download_history for update using (auth.uid() = user_id);
