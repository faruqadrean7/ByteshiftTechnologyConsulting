CREATE TABLE cms_users (
 id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 email TEXT NOT NULL UNIQUE CHECK (email = lower(email)),
 password_hash TEXT NOT NULL,
 role TEXT NOT NULL CHECK (role IN ('admin','editor')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE cms_sessions (
 token_hash TEXT PRIMARY KEY,
 user_id BIGINT NOT NULL REFERENCES cms_users(id) ON DELETE CASCADE,
 expires_at TIMESTAMPTZ NOT NULL,
 created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX cms_sessions_expiry_idx ON cms_sessions(expires_at);
CREATE TABLE cms_entries (
 kind TEXT NOT NULL CHECK (kind IN ('page','article')),
 slug TEXT NOT NULL CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
 locale TEXT NOT NULL CHECK (locale IN ('id','en')),
 published_revision_id BIGINT,
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 PRIMARY KEY(kind,slug,locale),
 CHECK (kind <> 'page' OR slug IN ('home','about','solutions','insights','contact','privacy'))
);
CREATE TABLE cms_revisions (
 id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 kind TEXT NOT NULL,
 slug TEXT NOT NULL,
 locale TEXT NOT NULL,
 revision_number INTEGER NOT NULL CHECK (revision_number > 0),
 title TEXT NOT NULL CHECK(length(btrim(title)) BETWEEN 1 AND 200),
 summary TEXT NOT NULL CHECK(length(btrim(summary)) BETWEEN 1 AND 1000),
 body JSONB NOT NULL CHECK(jsonb_typeof(body) = 'object'),
 seo_title TEXT NOT NULL DEFAULT '',
 seo_description TEXT NOT NULL DEFAULT '',
 category TEXT NOT NULL DEFAULT '',
 attribution TEXT NOT NULL DEFAULT '',
 status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','submitted','returned','published')),
 review_note TEXT NOT NULL DEFAULT '',
 author_id BIGINT NOT NULL REFERENCES cms_users(id),
 reviewer_id BIGINT REFERENCES cms_users(id),
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 submitted_at TIMESTAMPTZ,
 published_at TIMESTAMPTZ,
 UNIQUE(kind,slug,locale,revision_number),
 UNIQUE(kind,slug,locale,id),
 FOREIGN KEY(kind,slug,locale) REFERENCES cms_entries(kind,slug,locale)
);
ALTER TABLE cms_entries ADD CONSTRAINT cms_published_revision_fk FOREIGN KEY(kind,slug,locale,published_revision_id) REFERENCES cms_revisions(kind,slug,locale,id);
CREATE INDEX cms_revisions_latest_idx ON cms_revisions(kind,slug,locale,revision_number DESC);
CREATE INDEX cms_revisions_submitted_idx ON cms_revisions(status) WHERE status = 'submitted';
CREATE FUNCTION guard_cms_revision_content() RETURNS trigger AS $$
BEGIN
 IF (NEW.kind,NEW.slug,NEW.locale,NEW.revision_number,NEW.title,NEW.summary,NEW.body,NEW.seo_title,NEW.seo_description,NEW.category,NEW.attribution,NEW.author_id,NEW.created_at)
    IS DISTINCT FROM
    (OLD.kind,OLD.slug,OLD.locale,OLD.revision_number,OLD.title,OLD.summary,OLD.body,OLD.seo_title,OLD.seo_description,OLD.category,OLD.attribution,OLD.author_id,OLD.created_at)
 THEN RAISE EXCEPTION 'revision content is immutable'; END IF;
 RETURN NEW;
END; $$ LANGUAGE plpgsql;
CREATE TRIGGER cms_revision_content_immutable BEFORE UPDATE ON cms_revisions FOR EACH ROW EXECUTE FUNCTION guard_cms_revision_content();
CREATE TABLE cms_audit (
 id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 actor_id BIGINT NOT NULL REFERENCES cms_users(id),
 action TEXT NOT NULL,
 kind TEXT NOT NULL,
 slug TEXT NOT NULL,
 locale TEXT NOT NULL,
 revision_id BIGINT,
 occurred_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE contact_messages (
 id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 name TEXT NOT NULL,
 email TEXT NOT NULL,
 whatsapp TEXT NOT NULL,
 topic TEXT NOT NULL,
 message TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','handling','done')),
 note TEXT NOT NULL DEFAULT '',
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE contact_rate_limits (
 client_hash TEXT NOT NULL,
 window_start TIMESTAMPTZ NOT NULL,
 count INTEGER NOT NULL,
 PRIMARY KEY(client_hash,window_start)
);
