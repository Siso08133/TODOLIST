# 📝 To-Do List Web Application

A simple, responsive, and user-friendly **To-Do List Web Application** developed using **HTML, CSS, and JavaScript**. The application allows users to create, complete, and delete tasks through a clean and intuitive interface.

The application is also **containerized using Docker** and served with the **Nginx web server**, making it easy to run consistently across different environments.

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [Project Structure](#-project-structure)
- [How the Application Works](#-how-the-application-works)
- [Running the Application Locally](#-running-the-application-locally)
- [Docker Implementation](#-docker-implementation)
- [Building the Docker Image](#-building-the-docker-image)
- [Running the Docker Container](#-running-the-docker-container)
- [Testing the Application](#-testing-the-application)
- [Publishing to Docker Hub](#-publishing-to-docker-hub)
- [Useful Docker Commands](#-useful-docker-commands)
- [Advantages of Containerization](#-advantages-of-containerization)
- [Future Improvements](#-future-improvements)
- [Conclusion](#-conclusion)
- [Author](#-author)

---

# 📖 Project Overview

The **To-Do List Web Application** is a frontend-based task management application designed to help users organize their daily activities and keep track of tasks.

Users can enter a task into the input field and add it to the task list. Each task can then be marked as completed or deleted when it is no longer needed.

The project demonstrates the integration of:

- Frontend web development
- JavaScript DOM manipulation
- Responsive user interface design
- Docker containerization
- Nginx web server deployment
- Docker image creation and distribution

---

# ✨ Features

The application provides the following features:

### ➕ Add Tasks
Users can enter a task and add it to the task list.

### ⌨️ Enter Key Support
Users can press the **Enter** key to quickly add a new task.

### ✅ Complete Tasks
Users can mark a task as completed. Completed tasks are visually distinguished from active tasks.

### ❌ Delete Tasks
Users can remove unwanted tasks from the task list.

### 📱 Responsive Interface
The application is designed to work on different screen sizes, including desktop and mobile devices.

### 🐳 Dockerized Application
The application is packaged into a Docker image and served using Nginx.

### ☁️ Docker Hub Deployment
The Docker image can be published to Docker Hub and shared with other users.

---

# 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creates the structure of the application |
| CSS3 | Provides styling and responsive design |
| JavaScript | Adds interactivity and application functionality |
| Docker | Containerizes the application |
| Nginx | Serves the frontend application |
| Docker Hub | Stores and distributes the Docker image |
| Visual Studio Code | Development environment |

---

# 📂 Project Structure

```text
TODOLIST/
│
├── index.html
├── style.css
├── script.js
├── Dockerfile
└── README.md