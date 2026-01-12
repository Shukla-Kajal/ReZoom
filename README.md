# ReZoom – AI Resume Scorer App

**ReZoom** is an AI-powered resume scoring web application that helps users evaluate how well their resume matches a given Job Description. Users can upload a resume in PDF format and instantly receive an **AI-generated match score and feedback**.  
The application is built using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)** with **Cohere AI** integration for intelligent text analysis.

---

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **AI Integration**: Cohere AI
- **File Upload**: Multer
- **PDF Parsing**: pdf-parse

---

## 🔑 Key Features

### 👤 User Features

- Upload resume in **PDF format**
- Enter a custom **Job Description**
- Get:
  - **Resume–JD Match Score (0–100)**
  - **AI-generated feedback**
- View resume analysis history
- Simple and user-friendly interface

---

### 🛡️ Admin Features

- Admin dashboard
- View all uploaded resumes
- Access:
  - User details
  - Resume scores
  - AI feedback
- Monitor overall resume analysis activity

---

## 🏠 Home Page

- Upload resume (PDF)
- Enter job description
- Click analyze to get instant AI results
- Clean and minimal UI for better usability

---

## 📄 Resume Analysis Flow

- User uploads a resume in PDF format
- Resume text is extracted using **pdf-parse**
- Resume text and Job Description are sent to **Cohere AI**
- AI generates:
  - Match score
  - Detailed feedback
- Results are stored in MongoDB and displayed on the frontend

---

## 📁 Project Structure

```plaintext
ReZoom/
├── backend_ai/
│   ├── Controllers/
│   ├── Models/
│   ├── Routes/
│   ├── conn.js
│   ├── index.js
│   └── .env
│
├── mern_ai/          # Frontend (Vite + React)
│
└── README.md
🔑 Environment Variables

Create a .env file inside the backend_ai folder and add:

PORT=4000
MONGO_URI=mongodb://localhost:27017/ai_resume_db
COHERE_API_KEY=your_cohere_api_key


⚠️ Do not push the .env file to GitHub

📌 API Endpoints
📄 Resume APIs
POST   /api/resume/add
GET    /api/resume/user/:userId
GET    /api/resume/admin

👤 User APIs
POST   /api/user/register
POST   /api/user/login

▶️ Project Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/ReZoom.git

2️⃣ Backend Setup
cd backend_ai
npm install
npm start


Backend will run on:

http://localhost:4000

3️⃣ Frontend Setup
cd mern_ai
npm install
npm run dev


Frontend will run on:

http://localhost:5173

🧪 Sample Output
{
  "score": 88,
  "feedback": "The resume aligns well with the required skills and experience."
}

🔐 Security & Best Practices

API keys stored securely using environment variables

.env added to .gitignore

No sensitive data committed to the repository

Proper separation of frontend and backend

🚧 Future Enhancements

Resume ranking system

Multiple Job Description comparison

Resume analysis export (PDF)

Cloud deployment (AWS / Render)

👩‍💻 Author

Kajal Shukla
B.Tech (Computer Science & Engineering)
MERN Stack Developer
📧 Email: kajalshukla2604@gmail.com

⭐ Support

If you like ReZoom, don’t forget to ⭐ star the repository and share it!
