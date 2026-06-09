Product Management System

A full-stack Product Management System built with React, FastAPI, and MongoDB. This application helps users manage products efficiently with features such as product creation, updating, deletion, searching, and inventory tracking through a modern and responsive interface.

🚀 Features
Create, Read, Update, and Delete (CRUD) products
Product search and filtering
Inventory and stock management
Responsive user interface
RESTful API integration
Form validation and error handling
MongoDB database support
Scalable and modular architecture
🛠️ Tech Stack
Frontend
React.js
Axios
CSS / Bootstrap / Tailwind CSS (Optional)
Backend
FastAPI
Python
Database
MongoDB
📂 Project Structure
product-management-system/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── app/
│   ├── routes/
│   ├── models/
│   ├── database/
│   └── main.py
│
└── README.md
⚙️ Installation
Clone the Repository
git clone https://github.com/your-username/product-management-system.git
cd product-management-system
Backend Setup
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt

uvicorn main:app --reload

Backend will run on:

http://localhost:8000
Frontend Setup
cd frontend

npm install

npm start

Frontend will run on:

http://localhost:3000
🔧 Environment Variables

Create a .env file in the backend directory:

MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=product_management
📡 API Endpoints
Method	Endpoint	Description
GET	/products	Get all products
GET	/products/{id}	Get product by ID
POST	/products	Create a product
PUT	/products/{id}	Update a product
DELETE	/products/{id}	Delete a product
📸 Screenshots

Add application screenshots here.

🔮 Future Enhancements
User Authentication
Role-Based Access Control
Dashboard Analytics
Product Categories
Image Upload Support
Cloud Deployment
