# AI Resume Analyzer

AI Resume Analyzer is a full-stack MERN application that helps users evaluate their resumes using ATS (Applicant Tracking System) analysis. Users can register, log in, upload PDF resumes, receive ATS scores, identify missing skills, and view their analysis history.

## Features

* User Registration and Login
* JWT Authentication
* Secure Password Hashing with bcrypt
* PDF Resume Upload
* Resume Text Extraction
* ATS Score Calculation
* Skill Detection
* Missing Skills Analysis
* Analysis History Dashboard
* MongoDB Atlas Integration
* Responsive User Interface

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS
* React Icons

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication
* bcryptjs
* Multer
* pdf-parse

## Project Structure

AI-Resume-Analyzer

├── backend

│ ├── config

│ ├── controllers

│ ├── models

│ ├── routes

│ ├── utils

│ └── server.js

│

└── frontend

├── src

│ ├── components

│ ├── pages

│ ├── api

│ └── assets

## Installation

### Clone Repository

```bash
git clone https://github.com/shaheryar-0/AI-Resume-Analyzer.git
cd AI-Resume-Analyzer
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Start Backend:

```bash
npm run dev
```

### Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

Backend will run on:

```text
http://localhost:5000
```

## How It Works

1. User creates an account.
2. User logs in securely using JWT authentication.
3. User uploads a PDF resume.
4. Backend extracts text from the PDF.
5. ATS analysis checks for required technical skills.
6. ATS score is calculated.
7. Results are stored in MongoDB.
8. Dashboard displays analysis history.



## Future Improvements

* AI-powered resume suggestions
* Job matching system
* Resume keyword optimization
* Cloud file storage
* User profile management
* Admin dashboard

## Author

Muhammad Shaheryar

GitHub:
https://github.com/shaheryar-0

LinkedIn:
https://linkedin.com/in/muhammad-shaheryar-8a6a39291

## License

This project is for educational and portfolio purposes.
