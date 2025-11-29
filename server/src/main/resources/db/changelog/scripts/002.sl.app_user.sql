--liquibase formatted sql

--changeset sheepai:002_create_app_user
CREATE TABLE app_user (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    username VARCHAR(255) NOT NULL,
    context TEXT
--     email VARCHAR(255) NOT NULL,
--     password VARCHAR(255) NOT NULL,
--     authority_id BIGINT,
--     CONSTRAINT app_user_authority_fk
--         FOREIGN KEY (authority_id) REFERENCES authority(id)
);
