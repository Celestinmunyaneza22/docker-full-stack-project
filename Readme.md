# E-Health Platform — PERN Stack (Hello World Setup)

This is the initial setup of an **E-Health Platform** using the **PERN stack** (PostgreSQL, Express.js, React, Node.js) and **Docker**.  
The current version includes a **Dockerized Express backend** that returns a "Hello World" message.

##  Project Structure
ehealth-platform/
├── client/ # React frontend (Coming soon)
├── server/ # Node.js + Express backend (Hello World)
│ ├── index.js # Express app
│ ├── package.json # Backend dependencies
│ └── Dockerfile # Docker config for backend
├── docker-compose.yml # Compose file for services
└── README.md

##  Tech Stack

| Layer        | Technology      |
|-------------|-----------------|
| Backend      | Node.js + Express.js |
| Frontend     | React.js (to be added) |
| Database     | PostgreSQL (to be added) |
| Containerization | Docker + Docker Compose |


## How to Run the Project

### 1. Clone the repository

git clone https://github.com/your-username/ehealth-platform.git
cd ehealth-platform
Start the backend using Docker Compose
docker-compose up --build
This will build and run the Express server on http://localhost:5000