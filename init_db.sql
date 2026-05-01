-- Drop existing database
DROP DATABASE IF EXISTS cms_db;

-- DDL Script for Customer Management System
CREATE DATABASE IF NOT EXISTS cms_db;
USE cms_db;

CREATE TABLE country (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE city (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    country_id BIGINT NOT NULL,
    FOREIGN KEY (country_id) REFERENCES country(id)
);

CREATE TABLE customer (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    dob DATE NOT NULL,
    nic VARCHAR(20) NOT NULL UNIQUE
);

CREATE TABLE customer_mobile (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    mobile_number VARCHAR(20) NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customer(id) ON DELETE CASCADE
);

CREATE TABLE customer_address (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    address_line_1 VARCHAR(255) NOT NULL,
    address_line_2 VARCHAR(255),
    country VARCHAR(255) NOT NULL,
    city VARCHAR(255) NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customer(id) ON DELETE CASCADE
);

CREATE TABLE customer_family_member (
    customer_id BIGINT NOT NULL,
    family_member_id BIGINT NOT NULL,
    PRIMARY KEY (customer_id, family_member_id),
    FOREIGN KEY (customer_id) REFERENCES customer(id) ON DELETE CASCADE,
    FOREIGN KEY (family_member_id) REFERENCES customer(id) ON DELETE CASCADE
);

-- DML Script for Customer Management System
INSERT INTO country (name) VALUES ('Sri Lanka'), ('India'), ('USA'), ('UK');

INSERT INTO city (name, country_id) VALUES 
('Colombo', 1), ('Kandy', 1), ('Galle', 1),
('Mumbai', 2), ('Delhi', 2),
('New York', 3), ('Los Angeles', 3),
('London', 4), ('Manchester', 4);

-- Initial Dummy Data
INSERT INTO customer (name, dob, nic) VALUES ('John Doe', '1990-01-01', '123456789V');
INSERT INTO customer_mobile (customer_id, mobile_number) VALUES (1, '0712345678');
INSERT INTO customer_address (customer_id, address_line_1, address_line_2, country, city) VALUES (1, 'No 1', 'Main Street', 'Sri Lanka', 'Colombo');

INSERT INTO customer (name, dob, nic) VALUES ('Jane Doe', '1995-05-05', '987654321V');
INSERT INTO customer_family_member (customer_id, family_member_id) VALUES (1, 2);
