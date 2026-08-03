CREATE TABLE aluno
(
    id             SERIAL PRIMARY KEY,
    primeiro_nome  VARCHAR(50)  NOT NULL,
    sobrenome_nome VARCHAR(100) NOT NULL,
    login          VARCHAR(100) NOT NULL UNIQUE,
    senha          VARCHAR(100) NOT NULL
);

CREATE TABLE messages_hub
(
    id      SERIAL PRIMARY KEY,
    periodo varchar(255)
);

CREATE TABLE aluno_hub
(
    id_aluno integer,
    id_hub   integer,
    FOREIGN KEY (id_aluno) REFERENCES aluno (id),
    FOREIGN KEY (id_hub) REFERENCES messages_hub (id)
);

INSERT INTO messages_hub (periodo) VALUES ('Primeiro Período');
INSERT INTO messages_hub (periodo) VALUES ('Segundo Período');
INSERT INTO messages_hub (periodo) VALUES ('Terceiro Período');
INSERT INTO messages_hub (periodo) VALUES ('Quarto Período');
INSERT INTO messages_hub (periodo) VALUES ('Quinto Período');
INSERT INTO messages_hub (periodo) VALUES ('Sexto Período');