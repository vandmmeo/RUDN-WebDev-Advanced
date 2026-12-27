CREATE TABLE IF NOT EXISTS users (
  id           INTEGER     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email        TEXT        NOT NULL UNIQUE,
  display_name TEXT        NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE users ADD COLUMN IF NOT EXISTS password_hash TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'user';
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
ALTER TABLE users ADD CONSTRAINT users_role_check CHECK (role IN ('user', 'moderator'));
UPDATE users
SET password_hash = '$2b$10$KVTX3/0jzl3qkiKA3Fhi7.GfU7kV.7eqK5iCK2hgsx6ipWSLZNKXe'
WHERE password_hash IS NULL;
ALTER TABLE users ALTER COLUMN password_hash SET NOT NULL;

DROP TABLE IF EXISTS cards;
CREATE TABLE cards (
  id         INTEGER     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title      TEXT        NOT NULL,
  is_done    BOOLEAN     NOT NULL DEFAULT false,
  is_urgent  BOOLEAN     NOT NULL DEFAULT false,
  owner_id   INTEGER     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
