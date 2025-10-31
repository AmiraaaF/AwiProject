-- Création d'un utilisateur admin pour Adminer
CREATE USER IF NOT EXISTS admin WITH PASSWORD 'admin123';
GRANT ALL PRIVILEGES ON DATABASE secureapp TO admin;

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    login TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'user'
); 