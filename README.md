#  Todo List Application

A simple and efficient Todo List application built using **Node.js, Express, MongoDB, and EJS**.  
This project allows users to create, update, and delete tasks with data stored in MongoDB.

---

##  Features

- Add new tasks
- Update existing tasks
- Delete single or multiple tasks
- Store tasks in MongoDB
- Server-side rendering using EJS
- Clean and simple UI

---

##  Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (MongoDB Compass for local management)
- **Template Engine:** EJS
- **Styling:** CSS
- **Version Control:** Git & GitHub

---

##  Project Structure
```
backend/
│
├── public/
│ └── styles.css
│
├── views/
│ ├── add.ejs
│ ├── list.ejs
│ ├── navbar.ejs
│ └── update.ejs
│
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
```
---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone https://github.com/RojuChitrakar/todo-list-mongodb
cd todo-list-mongodb/backend
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Create environment variables

Create a .env file in the root directory:
```bash
MONGO_URL=mongodb://localhost:27017
DB_NAME=ToDoProject
PORT=3200
```

### 4️⃣ Start MongoDB

Make sure MongoDB is running locally

### 5️⃣ Run the application
```bash
npm start
```

or (if using nodemon):
```bash
npm run dev
```
