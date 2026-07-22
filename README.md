# Wedding Suit Collection Management System

**Project Overview**

- Developed a Wedding Suit Collection Management System using Next.js, Node.js, Express.js, and MongoDB to manage suit collections, customer orders, availability, and rental/purchase details through a centralized platform.
- Implemented secure authentication using JWT and Bcrypt, with role-based access control for customers and administrators to ensure secure and controlled system access.
- Designed responsive and modern user interfaces using React, Tailwind CSS, and Framer Motion, and developed RESTful APIs for efficient data management and seamless frontend-backend integration.

## Tech Stack

### Frontend
- **Framework:** Next.js (React)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **HTTP Client:** Axios
- **Language:** TypeScript (TSX)

### Backend
- **Framework:** Express.js (Node.js)
- **Database:** MongoDB (using Mongoose)
- **Authentication:** JWT (JSON Web Tokens) & Bcrypt
- **File Uploads:** Multer & Cloudinary
- **Environment Management:** dotenv
- **CORS:** enabled

## Project Structure

- `wedding/` - Contains the backend Express application (API server).
- `wedding-frontend/` - Contains the frontend Next.js application.

## Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB instance (Local or MongoDB Atlas)
- Cloudinary Account (for image uploads)

## Setup & Installation

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd wedding
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Ensure you have a `.env` file in the `wedding` directory with your environment variables. Example:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```
4. Start the backend server:
   ```bash
   node index.js
   ```
   *(The server will typically run on `http://localhost:5000`)*

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd wedding-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:3000`.

## Features
- **Suit Collection Management:** View, add, and manage suits with details like rental/purchase price, category, availability, description, and images.
- **Order & Rental System:** Customers can place rent or purchase orders for suits. Orders are tracked with statuses through a centralized platform.
- **Secure Authentication & RBAC:** JWT and Bcrypt used for secure login. Role-based access control (RBAC) separates administrative capabilities from normal customer actions.
- **Modern User Interface:** Responsive, dynamic UI featuring Framer Motion for smooth animations and Tailwind CSS for rapid, beautiful styling.
- **Image Upload:** Integrated with Cloudinary for handling suit images securely.
