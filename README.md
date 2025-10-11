# Bramha_JobForm 🚀

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)  
[![React](https://img.shields.io/badge/React-17.0.2-blue?logo=react&logoColor=white)](https://reactjs.org/)  
[![TypeScript](https://img.shields.io/badge/TypeScript-5.1-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)  
[![Spring Boot](https://img.shields.io/badge/SpringBoot-3.2.0-green?logo=spring&logoColor=white)](https://spring.io/projects/spring-boot)  
[![Java](https://img.shields.io/badge/Java-21-orange?logo=java&logoColor=white)](https://www.java.com/)  
[![Docker](https://img.shields.io/badge/Docker-24.0-blue?logo=docker&logoColor=white)](https://www.docker.com/)  
[![Netlify](https://img.shields.io/badge/Netlify-23.2.0-lightblue?logo=netlify&logoColor=white)](https://www.netlify.com/)  
[![Render](https://img.shields.io/badge/Render-2025-purple?logo=render&logoColor=white)](https://render.com/)  
[![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-Automation-black?logo=githubactions&logoColor=white)](https://github.com/features/actions)  

Bramha_JobForm is a **multi-step hiring portal** for [Bramha Media Group](https://www.linkedin.com/company/bramha-media-group/).  
Applicants can submit their information directly via email using **Java Mail Sender** 📧.  

Frontend: **React + TypeScript** 💻  
Backend: **Spring Boot + Java 21** ☕  
CI/CD: **GitHub Actions** ⚙️  
Deployment: **Render (Backend)** & **Netlify (Frontend)** 🌐  

---

## 🌟 Features

- ✨ Multi-step job application form  
- 📧 Form submission via **Java Mail Sender**  
- 🖥 Frontend: **React + TypeScript**  
- ☕ Backend: **Spring Boot + Java 21**  
- ⚙️ CI/CD via **GitHub Actions**  
- 🐳 Docker & Docker Compose support  
- 🚀 Deployment: Render (Backend), Netlify (Frontend)

---

## 🛠 Tech Stack

| Layer        | Technology / Tool          | Badge |
|-------------|---------------------------|-------|
| Frontend    | React + TypeScript        | ![React](https://img.shields.io/badge/React-17.0.2-blue?logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-5.1-blue?logo=typescript&logoColor=white) |
| Backend     | Spring Boot + Java 21     | ![Spring Boot](https://img.shields.io/badge/SpringBoot-3.2.0-green?logo=spring&logoColor=white) ![Java](https://img.shields.io/badge/Java-21-orange?logo=java&logoColor=white) |
| Email       | Java Mail Sender          | 📧 |
| CI/CD       | GitHub Actions            | ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-Automation-black?logo=githubactions&logoColor=white) |
| Container   | Docker & Docker Compose   | ![Docker](https://img.shields.io/badge/Docker-24.0-blue?logo=docker&logoColor=white) |
| Deployment  | Render (Backend)          | ![Render](https://img.shields.io/badge/Render-2025-purple?logo=render&logoColor=white) |
| Deployment  | Netlify (Frontend)        | ![Netlify](https://img.shields.io/badge/Netlify-23.2.0-lightblue?logo=netlify&logoColor=white) |

---

## 📂 Project Structure

formsubmissiom/formsubmission/ ☕ – Spring Boot backend
1.1 src/ – Source code
1.2 Dockerfile – Docker configuration for backend
1.3 application.properties – Backend configuration

Brahma_Frontend/ 💻 – React + TypeScript frontend
2.1 src/ – Frontend source code
2.2 public/ – Public assets
2.3 package.json – Frontend dependencies and scripts
2.4 DockerFile -  Docker configuration for frontend

docker-compose.yml 🐳 – Docker Compose setup for backend and frontend

README.md – Project documentation
---

## ⚙️ Setup & Installation

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/Bramha_JobForm.git
cd Bramha_JobForm
```

2️⃣ Backend Setup ☕
```bash
cd backend
./mvnw clean install        # Build project
./mvnw spring-boot:run      # Run server
```
Or using Docker:
```bash
docker-compose up --build
```


3️⃣ Frontend Setup 💻
```bash
cd frontend
npm install/npm i
npm start                   # Development server
```
Build for production (Netlify deployment):
```bash
npm run build               # Generates the dist folder
```
---
📧 Form Submission

All job application data is sent directly to configured emails.

Configure the SMTP settings in - fromsubmission/src/main/resources/application.properties

---

📦 CI/CD Pipeline ⚙️

Continuous Integration: GitHub Actions for backend & frontend testing and builds

Deployment:

Backend → Render via Docker

Frontend → Netlify using production dist folder

---

⚡ Usage

Start backend server (localhost:8080)

Start frontend server (localhost:5173)

Fill the multi-step job form

Applicant data is automatically sent to configured emails 📧

---

🤝 Contributing

Contributions are welcome! Please fork the repo and create a pull request for bug fixes, improvements, or new features.
---

🧑‍💻 Author

Ayush Gupta
💼 GitHub: https://github.com/Brew-and-Bugs-with-Ayush

🌐 LinkedIn: https://www.linkedin.com/in/ayush-gupta004

📧 Email: ayushgupta.Codex@gmail.com

---

📝 License

This project is licensed under the MIT License — feel free to use, learn, and build upon it.

---

🌟 Support

If you find this project helpful, please ⭐ star the repository — it helps others discover it and motivates continued development!

“Code. Build. Flow. — That’s Bramha_JobForm Hiring Portal.” 🚀
