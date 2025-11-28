--liquibase formatted sql

--changeset sheepai:001_create_authority
CREATE TABLE authority (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);
