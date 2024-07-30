create function decrement_generations (id uuid)
returns void as
$$
  update generation_credits
  set count = count - 1
  where user_id = id
$$
language sql volatile;