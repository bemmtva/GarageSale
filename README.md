# GarageSale
GarageSale – Full Stack CRUD Web Application
+ Overview

GarageSale is a full-stack web application built using Spring Boot (backend) and React (frontend).
It is designed as a simple marketplace-style CRUD system where users can manage products, including adding, updating, viewing, searching, and deleting items, along with image handling.


🚀 Features:
+ Product Management (CRUD)
+ Add new products with details and images 
+ View list of all products 
+ View single product by ID 
+ Update existing products 
+ Delete products 
+ Search Functionality 
+ Search products by keyword or name 
+ Image Handling
+ Upload product images 
+ Retrieve and display data and images from backend

🌐 REST API:

Fully RESTful backend built with Spring Boot
Uses proper HTTP methods:
GET – fetch data
POST – create data
PUT – update data
DELETE – remove data

🔗 Frontend Integration:
React frontend communicates with backend via REST APIs

🧱 Tech Stack:

🖥️ Frontend
React.js
JavaScript 
Axios
HTML/CSS

⚙️ Backend
Java
Spring Boot
Spring MVC
Spring Data JPA
Hibernate

🗄️ Database
PostgreSQL


🏗️ Architecture:

The project follows a layered architecture:

Controller Layer → Service Layer → Repository Layer → Database

Flow:
React frontend sends HTTP request
Spring Boot Controller handles request
Service layer processes business logic
Repository interacts with database (JPA)
Response is sent back to frontend


⚙️ Setup Instructions:

Clone repository
git clone https://github.com/bemmtva/GarageSale.git