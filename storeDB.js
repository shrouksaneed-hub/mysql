// Part 3: (Using Node.js and MySQL) Answer the Questions below based on the given
// Scenario
// The small retail store needs a RESTful API to manage information about its products, suppliers, and sales.


CREATE DATABASE store;

CREATE TABLE Products(
    ProductID INT PRIMARY KEY NOT null AUTO_INCREMENT,
    ProductName varchar(200),
    Price         DECIMAL(10, 2) NOT NULL,
    StockQuantity INT NOT NULL DEFAULT 0,
    SupplierID    INT

)


CREATE TABLE Suppliers(
    SupplierID   INT AUTO_INCREMENT PRIMARY KEY,
    SupplierName VARCHAR(255) NOT NULL,
    ContactNumber VARCHAR(20)
);


CREATE TABLE Sales(
    SaleID       INT AUTO_INCREMENT PRIMARY KEY,
    ProductID    INT NOT NULL,
    QuantitySold INT NOT NULL,
    SaleDate     DATE NOT NULL,
);
