CREATE TABLE IF NOT EXISTS catalogue_overrides (
  product_id text PRIMARY KEY,
  revision integer NOT NULL DEFAULT 1,
  deleted boolean NOT NULL DEFAULT false,
  document jsonb NOT NULL
);

CREATE TABLE IF NOT EXISTS whatsapp_orders (
  id uuid PRIMARY KEY,
  customer_name text NOT NULL,
  selection jsonb NOT NULL,
  items jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS whatsapp_orders_recent ON whatsapp_orders (created_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS request_limits (
  bucket text PRIMARY KEY,
  expires_at timestamptz NOT NULL,
  attempts integer NOT NULL
);
CREATE INDEX IF NOT EXISTS request_limits_expiry ON request_limits (expires_at);
