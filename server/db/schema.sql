CREATE TABLE IF NOT EXISTS users (
  id           INTEGER     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email        TEXT        NOT NULL UNIQUE,
  display_name TEXT        NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

DROP TABLE IF EXISTS cards;
CREATE TABLE cards (
  id         INTEGER     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title      TEXT        NOT NULL,
  is_done    BOOLEAN     NOT NULL DEFAULT false,
  is_urgent  BOOLEAN     NOT NULL DEFAULT false,
  owner_id   INTEGER     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
