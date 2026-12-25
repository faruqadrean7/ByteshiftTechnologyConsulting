CREATE FUNCTION reject_sector_revision_update() RETURNS trigger AS $$
BEGIN
    RAISE EXCEPTION 'sector revisions are immutable; create a new revision';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER sector_revision_immutable
BEFORE UPDATE ON sector_revisions
FOR EACH ROW EXECUTE FUNCTION reject_sector_revision_update();

CREATE TABLE sector_publication_events (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug TEXT NOT NULL REFERENCES sector_entries(slug) ON DELETE CASCADE,
    revision_id BIGINT NOT NULL,
    published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    FOREIGN KEY (slug, revision_id) REFERENCES sector_revisions(slug, id)
);

CREATE FUNCTION record_sector_publication() RETURNS trigger AS $$
BEGIN
    IF NEW.published_revision_id IS DISTINCT FROM OLD.published_revision_id
       AND NEW.published_revision_id IS NOT NULL THEN
        INSERT INTO sector_publication_events (slug, revision_id)
        VALUES (NEW.slug, NEW.published_revision_id);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER sector_publication_audit
AFTER UPDATE OF published_revision_id ON sector_entries
FOR EACH ROW EXECUTE FUNCTION record_sector_publication();
