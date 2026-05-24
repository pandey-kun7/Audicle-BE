# 🎵 Audio Server Pipeline

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Educational-blue?style=for-the-badge)

A lightweight and efficient audio streaming pipeline built with Express.js and `yt-dlp`. This server allows you to stream audio directly from various platforms via a simple API endpoint.

---

## 🖼️ Preview
![Project Header](./image.png)

---

## 🚀 Features
- **Direct Streaming:** Pipes audio data directly from `yt-dlp` to the client response.
- **WebM Format:** Delivers high-quality audio in `.webm` format.
- **Simple API:** Single POST endpoint for easy integration.
- **CORS Enabled:** Ready for cross-origin requests.

---

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js
- **Core Engine:** `yt-dlp` (via child process)
- **Dev Tools:** Nodemon

---

## ⚙️ Installation & Usage

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd audio-server-pipeline
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   *The server will start running on `http://localhost:8000`*

4. **API Endpoint:**
   - **POST** `/api/download`
   - **Body:** `{ "url": "YOUR_VIDEO_URL" }`
   - **Response:** Audio stream (attachment: `audio.webm`)

---

## ⚠️ Important Disclaimer
> [!IMPORTANT]
> This project is for **educational purposes only** and was made for **fun**. It is **not intended for commercial use**. Please respect the terms of service of any platforms accessed through this tool.

---

*Made with ❤️ for learning and experimentation.*
