DROP TABLE IF EXISTS files;
DROP TABLE IF EXISTS folders CASCADE;
/* files dropped before folders because files depends on folders. 
otherwise postgresql will complain that files still references folders */

CREATE TABLE folders(
    id SERIAL PRIMARY KEY,
    name TEXT UNIQUE NOT NULL
);

CREATE TABLE files(
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    size INTEGER NOT NULL,
    folder_id INTEGER NOT NULL REFERENCES folders(id) ON DELETE CASCADE,
    UNIQUE(name, folder_id)
)
/* folders is created before files because files references folders with a foreign key */