CREATE DATABASE filedb;

USE filedb;

CREATE TABLE users(
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100),
    password VARCHAR(255)
);

CREATE TABLE files(
    id INT PRIMARY KEY AUTO_INCREMENT,
    filename VARCHAR(255),
    filepath VARCHAR(255),
    downloads INT DEFAULT 0
);

CREATE TABLE activity_logs(
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    activity VARCHAR(255)
);