CREATE TABLE sector_entries (
    slug TEXT PRIMARY KEY CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    published_revision_id BIGINT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE sector_revisions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug TEXT NOT NULL REFERENCES sector_entries(slug) ON DELETE CASCADE,
    revision_number INTEGER NOT NULL CHECK (revision_number > 0),
    name TEXT NOT NULL CHECK (length(trim(name)) > 0),
    summary TEXT NOT NULL CHECK (length(trim(summary)) > 0),
    problem TEXT NOT NULL CHECK (length(trim(problem)) > 0),
    technology_focus TEXT NOT NULL CHECK (length(trim(technology_focus)) > 0),
    planned_offering TEXT NOT NULL DEFAULT '',
    development_status TEXT NOT NULL CHECK (development_status IN ('exploring', 'building', 'coming_soon')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (slug, revision_number),
    UNIQUE (slug, id)
);

ALTER TABLE sector_entries
    ADD CONSTRAINT published_revision_belongs_to_sector
    FOREIGN KEY (slug, published_revision_id)
    REFERENCES sector_revisions(slug, id);

CREATE INDEX sector_revisions_latest_idx ON sector_revisions(slug, revision_number DESC);
CREATE INDEX sector_entries_published_idx ON sector_entries(slug) WHERE published_revision_id IS NOT NULL;
