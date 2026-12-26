CREATE TABLE cms_settings (
 singleton BOOLEAN PRIMARY KEY DEFAULT true CHECK(singleton),
 contact_email TEXT NOT NULL DEFAULT '',
 whatsapp_url TEXT NOT NULL DEFAULT '',
 site_title TEXT NOT NULL DEFAULT 'ByteShift Technology',
 site_description TEXT NOT NULL DEFAULT '',
 updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
INSERT INTO cms_settings(singleton) VALUES(true);
