CREATE TABLE cms_media (
 id TEXT PRIMARY KEY CHECK(length(id)=32),
 filename TEXT NOT NULL,
 mime_type TEXT NOT NULL CHECK(mime_type IN ('image/png','image/jpeg','image/webp')),
 byte_size INTEGER NOT NULL CHECK(byte_size > 0 AND byte_size <= 2097152),
 alt_text TEXT NOT NULL CHECK(length(btrim(alt_text)) BETWEEN 1 AND 500),
 license TEXT NOT NULL CHECK(length(btrim(license)) BETWEEN 1 AND 500),
 uploaded_by BIGINT NOT NULL REFERENCES cms_users(id),
 created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
