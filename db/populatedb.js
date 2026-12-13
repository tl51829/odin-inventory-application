#! /usr/bin/env node
const { Client } = require("pg");

const SQL = `
DROP TABLE IF EXISTS types CASCADE;
DROP TABLE IF EXISTS pokemons CASCADE;

CREATE TABLE IF NOT EXISTS types (
    type VARCHAR ( 255 ) PRIMARY KEY NOT NULL,
    image_url TEXT
);

CREATE TABLE IF NOT EXISTS pokemons (
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    pokemon VARCHAR ( 255 ) NOT NULL,
    type VARCHAR ( 255 ) REFERENCES types(type) ON DELETE CASCADE NOT NULL,
    quantity INT NOT NULL,
    image_url TEXT
);

INSERT INTO types (type, image_url)
VALUES
    ('Fire', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/small/10.png'),
    ('Water', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/small/11.png'),
    ('Grass', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/small/12.png');

INSERT INTO pokemons (pokemon, type, quantity, image_url)
VALUES
    ('Charmander', 'Fire', 1, 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-viii/brilliant-diamond-shining-pearl/icons/4.png'),
    ('Cyndaquil', 'Fire', 3, 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-viii/brilliant-diamond-shining-pearl/icons/155.png'),
    ('Torchic', 'Fire', 2, 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-viii/brilliant-diamond-shining-pearl/icons/255.png'),
    ('Squirtle', 'Water', 2, 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-viii/brilliant-diamond-shining-pearl/icons/7.png'),
    ('Totodile', 'Water', 2, 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-viii/brilliant-diamond-shining-pearl/icons/158.png'),
    ('Mudkip', 'Water', 3, 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-viii/brilliant-diamond-shining-pearl/icons/258.png'),
    ('Bulbasaur', 'Grass', 1, 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-viii/brilliant-diamond-shining-pearl/icons/1.png'),
    ('Chikorita', 'Grass', 2, 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-viii/brilliant-diamond-shining-pearl/icons/152.png'),
    ('Treecko', 'Grass', 1, 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-viii/brilliant-diamond-shining-pearl/icons/252.png');
`

async function main() {
    console.log("seeding...");
    const client = new Client({ connectionString: process.env.DATABASE_URL });
    await client.connect();
    await client.query(SQL);
    await client.end();
    console.log("end");
}

main();