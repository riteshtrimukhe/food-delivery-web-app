# Food Delivery Web Application

A full-stack food delivery application with separate admin panel, customer frontend, and backend API.

## 🔒 Important Security Notice

**Never commit `.env` files to Git!** All sensitive credentials are stored in `.env` files which are ignored by Git.

## Project Structure

- **admin-panel/**: Admin dashboard for managing food items and orders
- **food-frontend/**: Customer-facing web application  
- **foodbackend/**: Spring Boot backend API

## Prerequisites

- Node.js (v14 or higher)
- Java Development Kit (JDK 11 or higher)
- MySQL Database
- Maven

## Setup Instructions

### 1. Database Setup

Create a MySQL database named `foodapp`:

```sql
CREATE DATABASE foodapp;
```

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd foodbackend/foodbackend
   ```

2. **Create `.env` file** from the example:
   ```bash
   copy .env.example .env   # Windows
   cp .env.example .env     # Linux/Mac
   ```

3. **Update the `.env` file** with your actual credentials:
   ```env
   DB_URL=jdbc:mysql://localhost:3306/foodapp
   DB_USERNAME=your_database_username
   DB_PASSWORD=your_database_password
   JWT_SECRET_KEY=generate_a_secure_256_bit_hex_string_here
   RAZORPAY_KEY=your_razorpay_key
   RAZORPAY_SECRET=your_razorpay_secret
   ```

   > **Tip:** Generate a secure JWT secret key using: 
   > ```bash
   > openssl rand -hex 64
   > ```

4. Build and run the backend:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

   The backend will run on `http://localhost:8080`

### 3. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd food-frontend
   ```

2. **Create `.env` file** from the example:
   ```bash
   copy .env.example .env   # Windows
   cp .env.example .env     # Linux/Mac
   ```

3. **Update the `.env` file**:
   ```env
   VITE_RAZORPAY_KEY=your_razorpay_key
   VITE_API_URL=http://localhost:8080
   ```

4. Install dependencies and start:
   ```bash
   npm install
   npm run dev
   ```

   The frontend will run on `http://localhost:5173`

### 4. Admin Panel Setup

1. Navigate to the admin panel directory:
   ```bash
   cd admin-panel
   ```

2. **Create `.env` file** from the example:
   ```bash
   copy .env.example .env   # Windows
   cp .env.example .env     # Linux/Mac
   ```

3. **Update the `.env` file**:
   ```env
   VITE_API_URL=http://localhost:8080
   ```

4. Install dependencies and start:
   ```bash
   npm install
   npm run dev
   ```

   The admin panel will run on `http://localhost:5174`

## Features

- User authentication and authorization
- Browse food menu
- Add items to cart
- Place orders
- Payment integration with Razorpay
- Admin panel for managing food items
- Order management

## Technologies Used

### Frontend
- React.js
- Vite
- React Router

### Backend
- Spring Boot
- Spring Security
- JWT Authentication
- MySQL
- JPA/Hibernate

### Payment
- Razorpay

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
