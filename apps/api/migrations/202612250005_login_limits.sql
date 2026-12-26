CREATE TABLE cms_login_limits (
 email_hash TEXT NOT NULL,
 window_start TIMESTAMPTZ NOT NULL,
 count INTEGER NOT NULL,
 PRIMARY KEY(email_hash,window_start)
);
