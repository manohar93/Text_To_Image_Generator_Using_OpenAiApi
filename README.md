# 🖼️ Text-to-Image Generator — Powered by OpenAI API

A sleek and responsive web application that transforms natural language prompts into stunning AI-generated images using OpenAI's image generation API. Built with the MERN stack, this project demonstrates full-stack integration, secure API handling, and dynamic rendering of AI-generated content.

---

## 🧠 Features

- ✨ Generate images from text prompts using OpenAI's API
- 🔐 Secure API key handling via backend proxy
- 🖼️ Dynamic image rendering with loading states
- 📜 Prompt history tracking (optional)
- 📱 Fully responsive UI for desktop and mobile
- 🧰 Modular codebase with clean separation of concerns

---

## 🧱 Tech Stack

| Frontend        | Backend         | Database   | API        | Styling     |
|-----------------|-----------------|------------|------------|-------------|
| React.js        | Node.js + Express | MongoDB    | OpenAI API | CSS / Tailwind / Styled Components |


---

🧪 API Testing — Postman
---------------------------------

All backend endpoints were thoroughly tested using Postman to ensure reliable functionality, secure authentication, and proper error handling.
🔌 API Reference

🧑‍💻 **User Authentication**
POST /api/user/register
Registers a new user.
- Body (JSON):
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"

POST /api/user/login
Authenticates user and returns JWT token.
- Body (JSON):
{
  "email": "john@example.com",
  "password": "securePassword123"
}
- Response:
{
  "token": "your-jwt-token",
  "user": {
    "id": "abc123",
    "email": "john@example.com"
  }
}

-----

💳 **Credits**
GET /api/user/credits
Returns current credit balance.
- Headers:
Authorization: Bearer <your-jwt-token>
- Response:
{
  "credits": 10
}


------

🖼️ **Image Generation**
POST /api/image/generate-image
Generates image from prompt using OpenAI.
- Headers:
Authorization: Bearer <your-jwt-token>
- Body (JSON):
{
  "prompt": "A futuristic city skyline at sunset"
}
- Response:
{
  "imageUrl": "https://openai-generated-image-url.com/image123.png"
}

