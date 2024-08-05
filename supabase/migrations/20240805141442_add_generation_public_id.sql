CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

ALTER TABLE
    generation_history
ADD COLUMN
    public_id uuid unique not null default uuid_generate_v4();
