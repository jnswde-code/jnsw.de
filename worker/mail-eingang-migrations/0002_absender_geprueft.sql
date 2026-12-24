-- Hat Email Routing den Absender bestätigt (DMARC)? Zeilen von vorher gelten als ungeprüft.
ALTER TABLE mail_eingang ADD COLUMN absender_geprueft INTEGER NOT NULL DEFAULT 0;
