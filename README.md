# Products List

A simple **Product Management System** built with **PHP, MySQL, HTML5, CSS3, and Vanilla JavaScript**.

The application provides a complete CRUD workflow for managing products through a separated frontend and backend architecture.

---

## Project Overview

The system allows users to:

* View all products.
* Add new products.
* Edit existing products.
* Delete products.
* Retrieve individual product details.
* Store and manage product data using MySQL.

---

## Features

### Product Management

* **Create** — Add new products.
* **Read** — Retrieve products from the database.
* **Update** — Edit existing products.
* **Delete** — Remove products.

Each product contains:

* ID
* Name
* Description
* Price

### Frontend

* Responsive products dashboard.
* Add/Edit product form.
* Dynamic product rendering.
* Delete confirmation.
* Loading and error handling.

### Backend

* PHP-based backend.
* MySQL database integration.
* Dedicated CRUD endpoints.
* JSON responses.
* Environment-based database configuration.

---

## Architecture

The project follows a simple **Frontend / Backend architecture**:

```text
Frontend
HTML + CSS + JavaScript
        │
        │ Fetch API
        ▼
Backend
PHP
        │
        │ MySQLi
        ▼
MySQL Database
```

### API Endpoints

| Endpoint             | Method | Description            |
| -------------------- | ------ | ---------------------- |
| `get.php`            | GET    | Get all products       |
| `get.php?id={id}`    | GET    | Get a specific product |
| `add.php`            | POST   | Add a product          |
| `update.php`         | POST   | Update a product       |
| `delete.php?id={id}` | GET    | Delete a product       |

---

## Database

The application uses **MySQL**.

### Database

```text
Products_List
```

### Products Table

```sql
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT NULL,
    price DECIMAL(10, 2) NOT NULL
);
```

Database credentials are loaded from `.env`:

```env
DB_HOST=localhost
DB_USER=your_username
DB_PASS=your_password
DB_NAME=Products_List
```

> Never commit your real `.env` file to GitHub.

---

## Project Structure

```text
Products-List/
│
├── back/
│   ├── add.php
│   ├── connection.php
│   ├── delete.php
│   ├── get.php
│   └── update.php
│
├── front/
│   ├── form.css
│   ├── form.html
│   ├── form.js
│   ├── index.html
│   ├── main.js
│   └── style.css
│
├── .env
├── .gitignore
├── DB.sql
└── README.md
```

### Main Files

* `index.html` — Products dashboard.
* `form.html` — Add/Edit product form.
* `main.js` — Product listing and actions.
* `form.js` — Form handling.
* `connection.php` — MySQL connection.
* `add.php` — Create product.
* `get.php` — Retrieve products.
* `update.php` — Update product.
* `delete.php` — Delete product.
* `DB.sql` — Database setup.
* `.env` — Local database configuration.

---

## Installation

### Requirements

* PHP 7.4+
* MySQL
* Git
* Modern web browser

### 1. Clone the Repository

```bash
git clone https://github.com/Mohamed-Ali-Developer/PHP-products-management.git
cd Products-List
```

### 2. Configure Environment

Create `.env` in the project root:

```env
DB_HOST=localhost
DB_USER=your_username
DB_PASS=your_password
DB_NAME=Products_List
```

### 3. Create the Database

Run the provided `DB.sql` file in MySQL.

### 4. Start the Server

From the project root:

```bash
php -S localhost:8000
```

Open:

```text
http://localhost:8000/front/index.html
```

---

## Technologies Used

* **PHP** — Backend
* **MySQL** — Database
* **MySQLi** — Database connectivity
* **HTML5** — Structure
* **CSS3** — Styling
* **JavaScript (ES6+)** — Frontend logic
* **Fetch API** — Client-server communication
* **Git & GitHub** — Version control

---

## Concepts Demonstrated

* CRUD Operations
* PHP Backend Development
* MySQL Database Integration
* REST-like API Endpoints
* Fetch API
* JSON Handling
* Form Handling
* Dynamic DOM Manipulation
* Environment Variables
* Frontend / Backend Separation
* Basic SQL Security Practices
