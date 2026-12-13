# Yash Ghode | Full Stack Developer Portfolio

A personal developer portfolio built to showcase my technical skills, projects, education, and development journey. The application includes a React-based frontend and a Node.js backend that handles contact form submissions.

🌐 **Live Portfolio:** [View Portfolio](https://yash-portfolio-six-pink.vercel.app/)

💻 **GitHub:** [yashghode11](https://github.com/yashghode11)

---

## About the Project

This portfolio provides an overview of my work as a Full Stack Developer, with a focus on modern web technologies and building responsive web applications.

It allows recruiters, developers, and visitors to explore my projects, technical skills, education, and experience, download my resume, and contact me directly through an integrated contact form.

## Features

- **Hero Section:** Introduction, developer profile, and quick navigation to projects and resume.
- **About Section:** Professional introduction and development interests.
- **Projects Section:** Showcase of selected development projects.
- **Skills Section:** Overview of technical skills and technologies.
- **Education Section:** Academic background.
- **Experience Section:** Professional and project-based experience.
- **Contact Section:** Interactive contact form with backend integration.
- **Resume Download:** Direct access to my resume.
- **Email Notifications:** Contact form submissions trigger email notifications.
- **Responsive UI:** Designed to provide a consistent experience across screen sizes.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- Material UI (MUI)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemailer

### Tools & Platforms
- Git and GitHub
- VS Code
- Postman
- Vercel (Frontend Deployment)

## Project Structure

```text
Yash_Portfolio/
│
├── backend/
│   ├── controllers/
│   │   └── contactController.js
│   ├── models/
│   │   └── Contact.js
│   ├── routes/
│   │   └── contactRoutes.js
│   ├── services/
│   │   └── emailService.js
│   ├── server.js
│   └── package.json
│
├── public/
│   └── Yash_Ghode_Resume.pdf
│
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js (22.x recommended for the backend)
- npm
- MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/yashghode11/Yash_Portfolio.git
```

```bash
cd Yash_Portfolio
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure Frontend Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:5000
```

### 4. Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 5. Configure Backend Environment Variables

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GMAIL_USER=your_email@gmail.com
GMAIL_APP_PASSWORD=your_gmail_app_password
```

Use a Gmail App Password for Nodemailer. Never commit your actual credentials or `.env` files to GitHub.

### 6. Run the Backend

From the `backend` directory:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 7. Run the Frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## Contact Form API

The backend provides an endpoint for handling portfolio contact submissions.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/contact` | Submit a contact message |

### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "message": "I would like to discuss an opportunity."
}
```

The API validates required fields, saves the contact information in MongoDB, and sends an email notification.

## Build for Production

To generate the frontend production build:

```bash
npm run build
```

The generated production files are available in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Deployment

The frontend is deployed on Vercel.

For production deployment:
1. Connect the GitHub repository to Vercel.
2. Set the frontend environment variable `VITE_API_URL` to the deployed backend API URL.
3. Deploy the backend separately on a Node.js hosting platform.
4. Configure the backend environment variables on the hosting platform.
5. Add the deployed frontend domain to the backend CORS configuration.

## Connect With Me

I'm open to entry-level software development opportunities, internships, and opportunities to contribute to real-world projects.

- **Portfolio:** [Visit Website](https://yash-portfolio-six-pink.vercel.app/)
- **GitHub:** [github.com/yashghode11](https://github.com/yashghode11)
- **LinkedIn:** [Connect with me](https://www.linkedin.com/in/yash-ghode-a1854b24a/)
- **Email:** [yashghode2004@gmail.com](mailto:yashghode2004@gmail.com)

---

⭐ If you find this project interesting, feel free to explore the repository and connect with me!
