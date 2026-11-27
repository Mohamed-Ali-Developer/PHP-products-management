# Products List – PHP CRUD Application

A simple product management application built with **Native PHP, MySQL, HTML5, CSS3, and Vanilla JavaScript**.

The application implements a complete CRUD workflow through a separated frontend and backend structure. The frontend communicates with PHP backend endpoints using the Fetch API, while MySQL is used to store and manage product data.

## Features

### Product Management
- **Create:** Add new products.
- **Read:** Retrieve and display all products.
- **Update:** Edit existing product information.
- **Delete:** Remove products with a confirmation step.
- **Product Details:** Retrieve an individual product by its ID.

Each product contains:
- ID
- Name
- Description
- Price

### Frontend
- Products dashboard with dynamic data rendering.
- Separate form for adding and editing products.
- Asynchronous requests using the Fetch API.
- Loading and error handling.
- Delete confirmation.
- Responsive interface.

### Backend
- PHP-based backend endpoints.
- MySQL database integration using MySQLi.
- CRUD operations.
- JSON responses for product retrieval.
- Environment-based database configuration.

## Application Architecture

The application follows a simple Frontend / Backend separation:

```text
┌──────────────────────────────┐
│          Frontend            │
│                              │
│   HTML + CSS + JavaScript    │
└──────────────┬───────────────┘
               │
               │ Fetch API
               ▼
┌──────────────────────────────┐
│           Backend            │
│                              │
│          Native PHP          │
│                              │
│  Product CRUD Endpoints      │
└──────────────┬───────────────┘
               │
               │ MySQLi
               ▼
┌──────────────────────────────┐
│          MySQL               │
│                              │
│       Products Table         │
└──────────────────────────────┘
```

## Backend Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `get.php` | GET | Retrieve all products |
| `get.php?id={id}` | GET | Retrieve a specific product |
| `add.php` | POST | Create a product |
| `update.php` | POST | Update an existing product |
| `delete.php?id={id}` | GET | Delete a product |

**Note:** The current implementation uses GET for deletion. A DELETE or POST request would be more appropriate for this operation.

## Database Design

The application uses MySQL with a database named `Products_List`.

### Products Table

```sql
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT NULL,
    price DECIMAL(10, 2) NOT NULL
);
```

### Environment Configuration

Database credentials are loaded from a `.env` file:

```env
DB_HOST=localhost
DB_USER=your_username
DB_PASS=your_password
DB_NAME=Products_List
```

Keep your actual `.env` file out of version control.

## Project Structure

```text
PHP-products-management/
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

### Main Components

| File | Responsibility |
|---|---|
| `back/connection.php` | Loads database configuration and establishes the MySQL connection. |
| `back/add.php` | Handles product creation. |
| `back/get.php` | Retrieves all products or a specific product. |
| `back/update.php` | Handles product updates. |
| `back/delete.php` | Handles product deletion. |
| `front/index.html` | Main products dashboard. |
| `front/main.js` | Fetches, renders, and handles product actions. |
| `front/form.html` | Add/Edit product form. |
| `front/form.js` | Handles form submission and product loading. |
| `DB.sql` | Creates the database and products table. |

## Technologies Used

| Category | Technologies |
|---|---|
| Backend | Native PHP |
| Database | MySQL |
| Database Connectivity | MySQLi |
| Frontend | HTML5, CSS3 |
| JavaScript | Vanilla JavaScript (ES6+) |
| Client-Server Communication | Fetch API |
| Version Control | Git & GitHub |

## Installation & Setup

### Prerequisites

- PHP 7.4 or higher
- MySQL
- Git
- Modern web browser

### 1. Clone the Repository

```bash
git clone https://github.com/Mohamed-Ali-Developer/PHP-products-management.git
cd PHP-products-management
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```env
DB_HOST=localhost
DB_USER=your_username
DB_PASS=your_password
DB_NAME=Products_List
```

Update the values according to your local MySQL configuration.

### 3. Create the Database

Import the provided `DB.sql` file into your MySQL server.

This script creates the `Products_List` database and the `products` table.

### 4. Start the Development Server

Run the following command from the project root:

```bash
php -S localhost:8000
```

### 5. Open the Application

Navigate to:

```text
http://localhost:8000/front/index.html
```

## Concepts Demonstrated

- CRUD Operations
- Native PHP Backend Development
- Frontend / Backend Separation
- MySQL Database Integration
- MySQLi
- Fetch API and Asynchronous JavaScript
- JSON Data Handling
- Dynamic DOM Manipulation
- Form Handling
- HTTP Methods
- Environment-Based Configuration

## Future Improvements

- Use prepared statements for all database queries.
- Implement consistent JSON responses across all backend endpoints.
- Use appropriate HTTP methods for each CRUD operation.
- Add server-side validation for product data.
- Improve error handling and database connection management.
- Add pagination and search functionality.
- Add automated tests.

## License

This project is developed for learning and demonstration purposes.
