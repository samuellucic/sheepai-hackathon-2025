--liquibase formatted sql

--changeset sheepai:003_create_example
CREATE TABLE example (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    count int NOT NULL
);
