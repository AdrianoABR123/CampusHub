CREATE TABLE aluno
(
    id             SERIAL PRIMARY KEY,
    primeiro_nome  VARCHAR(50)  NOT NULL,
    sobrenome VARCHAR(100) NOT NULL,
    login          VARCHAR(100) NOT NULL UNIQUE,
    senha          VARCHAR(100) NOT NULL
);
