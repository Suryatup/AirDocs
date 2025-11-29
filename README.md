📝 AirDocs — Smart File Management System

AirDocs is a full-stack web application that allows users to upload, view, and manage files securely.
The system includes:

🔐 User Authentication (Login/Register)

☁️ File Upload to Firebase Storage

🗂️ File Metadata Stored in MySQL

📤 Downloadable Shareable File Links

📁 View My Uploads (with description & edit)

💻 React Frontend + Spring Boot Backend

🚀 Tech Stack
Frontend

React.js

Material UI (MUI)

Axios

React Router

Framer Motion (animations)

Backend

Spring Boot

MySQL

Firebase Storage

Spring Security (custom login)

📦 Project Structure
AirDocs/
│
├── Frontend/          # React web app
│   ├── src/
│   ├── public/
│   └── package.json
│
├── Backend/           # Spring Boot API
│   ├── src/main/java/
│   ├── src/main/resources/
│   └── pom.xml
│
└── README.md

⚙️ How to Run the Project
🖥️ 1. Run the Backend (Spring Boot)
Step 1: Configure Database

Update application.properties:

spring.datasource.url=jdbc:mysql://localhost:3306/airdocs
spring.datasource.username=root
spring.datasource.password=yourpassword

Step 2: Add your Firebase service account JSON

Place file at:

Backend/src/main/resources/firebase-service-account.json


(This file is ignored in Git — add manually)

Step 3: Start Backend

Run:

mvn spring-boot:run


API runs at:

http://localhost:8080

🌐 2. Run the Frontend (React)

Open terminal inside the Frontend folder:

npm install
npm start


Frontend runs at:

http://localhost:3000

🔗 API Endpoints Overview
Method	Endpoint	Description
POST	/auth/register	Register new user
POST	/auth/login	Login user
POST	/upload	Upload file (Firebase + DB save)
GET	/files/user/{id}	Get user files
PUT	/files/update/{id}	Update description
DELETE	/files/delete/{id}	Delete file
⭐ Features

💾 Secure File Upload

🔐 JWT Authentication

📤 Shareable URL per file

✏️ Editable description

📊 Upload count badge

🎨 Clean, modern UI with animations

📱 Fully responsive

📸 UI Screenshots (Add when ready)

Home Page

Login Page

Upload Page

View My Files Page

🛡️ Security Notes

firebase-service-account.json is ignored in Git

Do NOT commit secrets

Use .env for sensitive values

🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

🧑‍💻 Developer

Surya A
React Developer | Spring Boot Developer
