CREATE TABLE IF NOT EXISTS birthday_entries (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  gift_id text UNIQUE,
  author text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (gift_id IS NOT NULL OR message IS NOT NULL)
);
