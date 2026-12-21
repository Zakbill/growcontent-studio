-- Étape 2 : clés de licence du studio installé (une par acheteuse) et ordinateurs activés (2 au plus par clé).
CREATE TABLE IF NOT EXISTS licences(cle TEXT PRIMARY KEY, email TEXT NOT NULL, cree INTEGER, revoquee INTEGER DEFAULT 0);
CREATE INDEX IF NOT EXISTS licences_email ON licences(email);
CREATE TABLE IF NOT EXISTS activations(cle TEXT NOT NULL, appareil TEXT NOT NULL, nom TEXT, premiere INTEGER, derniere INTEGER, PRIMARY KEY(cle, appareil));
