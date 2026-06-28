# LEARNING-MANAGEMENT-SYSTEM
# 📚 AI Learning Management System (LMS)

A full-stack **Learning Management System** with AI-powered tutor, built using:

* ⚛️ Frontend: Next.js + Tailwind/JS
* ☕ Backend: Spring Boot
* 🛢 Database: MySQL
* 🤖 AI: Custom AI chat integration

---

# 🚀 Features

## 👨‍🎓 Student

* Register & Login (JWT Authentication)
* Create Profile
* Browse Courses
* Enroll in Courses
* Track Progress 📊
* View Lessons
* AI Tutor Chat 🤖

## 👨‍🏫 Teacher

* Create Profile
* Create & Manage Courses
* View Enrolled Students
* Track Student Progress

## 🛠 Admin

* View All Users
* Manage Students & Teachers
* View Courses

---

# 🧠 AI Feature

* Ask questions about:

  * Courses
  * Lessons
  * Concepts (e.g. REST API)
* Smart responses using AI service

---

# 🏗 Tech Stack

## Frontend

* Next.js (App Router)
* Axios
* GSAP (animations)
* CSS Modules / Tailwind

## Backend

* Spring Boot
* Spring Security (JWT)
* JPA / Hibernate

## Database

* MySQL

---

# 🔐 Authentication Flow

```text
Login → JWT Cookie → /auth/me → Role Check
   ├── STUDENT → profile-exists → dashboard/add-profile
   ├── TEACHER → profile-exists → dashboard/add-profile
   └── ADMIN → dashboard
```

---

# 📂 Project Structure

## Backend (Spring Boot)

```
com.example.demo
│
├── Controller
├── Service
├── Repo
├── Entity
├── Security
└── Ai
```

## Frontend (Next.js)

```
app/
├── student/
├── teacher/
├── admin/
├── login/
└── components/
```

---

# ⚙️ Setup Instructions

## 1️⃣ Backend Setup

```bash
cd backend
mvn spring-boot:run
```

### application.properties

```
spring.datasource.url=://localhost:3306/lms
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
```

---

## 2️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# 🌐 API Endpoints (Sample)

## Auth

* `POST /auth/login`
* `GET /auth/me`

## Student

* `GET /student/profile`
* `GET /student/courses`
* `POST /student/courses/{id}/enroll`
* `GET /student/my-courses`

## Teacher

* `GET /teacher/course`
* `GET /teacher/course/{id}/enrollments`

## Admin

* `GET /admin/get/user`
* `GET /admin/get/teacher`
* `GET /admin/get/students`
* `GET /admin/get/course`

---

# 📊 Progress Logic

```text
Progress = (Completed Lessons / Total Lessons) * 100
```

* Auto updates on lesson completion
* Marks course as COMPLETED at 100%

---

# 🛡 Security

* JWT Authentication (Cookie-based)
* Role-based authorization:

  * STUDENT
  * TEACHER
  * ADMIN

---

# 🧪 Future Improvements

* 📊 Dashboard analytics
* 📜 Certificate generation
* 💬 Real-time chat
* 📱 Mobile responsive UI
* 🔔 Notifications system

---

# 🙌 Author

**Amlesh Kumar**

---

# ⭐ If you like this project

Give it a ⭐ on GitHub!






# AUTH 

REGISTER
<img width="1903" height="911" alt="Screenshot 2026-06-27 184404" src="https://github.com/user-attachments/assets/ff2c05da-6766-40e4-abf9-34612637fc51" />

EMAIL CLICK VERIVICATION
<img width="653" height="270" alt="Screenshot 2026-06-27 184513" src="https://github.com/user-attachments/assets/144a34ba-62e5-49db-8ec6-7b9273c2ce05" />

LOGIN
<img width="1896" height="911" alt="Screenshot 2026-06-27 184702" src="https://github.com/user-attachments/assets/05bdaad8-0ea7-4aa3-aa34-d8a3c2f83149" />


# STUDENT
DASHBOARD
<img width="1894" height="912" alt="Screenshot 2026-06-27 185304" src="https://github.com/user-attachments/assets/3e6c7de9-cedd-4950-8e72-5e5c0e475c95" />

PROFILE
<img width="1890" height="906" alt="Screenshot 2026-06-27 185225" src="https://github.com/user-attachments/assets/5b648253-9cc8-4a59-ba69-4db9926dfc7e" />

COURSE CREATION
<img width="1897" height="915" alt="Screenshot 2026-06-27 185527" src="https://github.com/user-attachments/assets/3fbc8642-c1aa-46f4-a00e-e7fad4cdaa91" />

ALL COURSE AND SEARCH COURSE 
<img width="1882" height="908" alt="Screenshot 2026-06-27 185620" src="https://github.com/user-attachments/assets/62ec3202-d008-4c52-8f50-6c4073ecf222" />

ADD OF LESSON IN COURSE 
<img width="911" height="882" alt="Screenshot 2026-06-27 190633" src="https://github.com/user-attachments/assets/8051cad3-051a-456a-9733-5d336d555530" />

ENROLLLED STUDENTS 





# STUDENT
PROFILE CREATION
<img width="1892" height="915" alt="Screenshot 2026-06-27 215538" src="https://github.com/user-attachments/assets/d75e6b0e-5605-4f55-ae01-c6f52e7757c3" />
PROFFILE PAGE 
<img width="1904" height="905" alt="Screenshot 2026-06-27 215808" src="https://github.com/user-attachments/assets/ad0a4967-da42-424b-8858-19b30c4c2e86" />
DASHBOARD
<img width="1894" height="907" alt="Screenshot 2026-06-27 215553" src="https://github.com/user-attachments/assets/06cf6cf7-7dae-4416-97e1-e9331671560d" />
ALL COURSES
<img width="1899" height="927" alt="Screenshot 2026-06-27 215629" src="https://github.com/user-attachments/assets/d94630a7-7959-47a0-ab31-69c35fc5da64" />

ENROLL IN COURSE 
<img width="1889" height="915" alt="Screenshot 2026-06-27 215643" src="https://github.com/user-attachments/assets/eca08ba3-a123-482d-a382-83c830017123" />

STUDENT ENROLLED COURSES
<img width="1899" height="909" alt="Screenshot 2026-06-27 215713" src="https://github.com/user-attachments/assets/18a5f95f-2fd9-44bf-b831-a0513d09827d" />
SEARCH COURSE 
<img width="1893" height="908" alt="Screenshot 2026-06-27 220631" src="https://github.com/user-attachments/assets/6014f696-8e76-4682-937a-929da8e2ab45" />

NOW UI RESPONSIVE 
MOBILE VIEW
navabar 
<img width="377" height="780" alt="Screenshot 2026-06-27 222212" src="https://github.com/user-attachments/assets/665f923a-083e-4a09-9e76-80030405f74a" />
overall resposive 
<img width="379" height="789" alt="Screenshot 2026-06-27 222249" src="https://github.com/user-attachments/assets/227f97b4-c44c-49d6-ba3d-a1a7816f6f56" />

<img width="381" height="791" alt="Screenshot 2026-06-27 222202" src="https://github.com/user-attachments/assets/c5e7702d-7e90-471a-a3b5-41ece9893295" />







