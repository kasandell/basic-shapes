CREATE TABLE IF NOT EXISTS generation_credits(
    -- id SERIAL PRIMARY KEY,
    user_id uuid references auth.users not null primary key,
    count int not null,
    expires_on timestamp with time zone default null,
    dt_created timestamp with time zone default timezone('utc'::text, now())
    -- dt_updated TIMESTAMP DEFAULT CURRENT_TIME ON UPDATE CURRENT_TIMESTAMP,
);
alter table generation_credits enable row level security;
create policy "Can only view own subs data." on generation_credits for select using (auth.uid() = user_id);
create policy "Can update own user data." on generation_credits for update using (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS generation_history(
    id SERIAL PRIMARY KEY,
    user_id uuid references auth.users not null,
    prompt text not null,
    output jsonb,
    dt_created timestamp with time zone default timezone('utc'::text, now())
    -- dt_updated TIMESTAMP DEFAULT CURRENT_TIME ON UPDATE CURRENT_TIMESTAMP,
);

alter table generation_history enable row level security;
create policy "Can only view own subs data." on generation_history for select using (auth.uid() = user_id);
create policy "Can update own user data." on generation_history for update using (auth.uid() = user_id);
