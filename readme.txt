# 🤖 AI ChatBot UI with Gemini API

## Overview
This project is a modern **AI ChatBot web interface** built using **HTML, CSS, and JavaScript**.  
The chatbot allows users to send messages, upload images, add emojis, and receive AI-generated responses.

The chatbot communicates with the **Google Gemini API** to generate intelligent replies in real time.

The UI includes:

- Floating chatbot widget
- Emoji picker
- Image upload support
- Thinking animation while the AI processes responses

---

## Problem Statement
Many websites require an **interactive chatbot** to help users with questions, support, or navigation. However, building a responsive and interactive chatbot UI from scratch can be time-consuming.

This project provides a **ready-to-use chatbot interface** that integrates with AI APIs like Gemini to deliver real-time responses.

---

## Features

- 💬 Real-time AI chat responses  
- 🤖 Integration with Gemini AI API  
- 😊 Emoji picker support  
- 📎 Image upload with message  
- ⏳ Animated "thinking" indicator  
- 📱 Responsive chatbot popup widget  
- 🎨 Modern UI design  

---

## Technologies Used

- HTML5  
- CSS3  
- JavaScript (Vanilla JS)  
- Google Gemini API  
- Emoji Mart (Emoji picker library)  
- Google Fonts  
- Material Symbols Icons  

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/ai-chatbot-ui.git
cd ai-chatbot-ui
```

---

### 2. Open the project in Visual Studio Code

Open the project folder using **Visual Studio Code**.

---

### 3. Install Live Server Extension

Install the **Live Server extension** in VS Code.

Steps:
1. Go to **Extensions**
2. Search for **Live Server**
3. Install the extension

---

### 4. Run the project

1. Right-click on **index.html**
2. Click **Open with Live Server**

This will automatically open the project in your browser.

Example:

```
http://127.0.0.1:5500/index.html
```

You will now see the **chatbot UI on the webpage**.

---

## Usage

1. Click the chatbot icon in the bottom-right corner.
2. Type a message.
3. The chatbot sends the request to the Gemini API.
4. The AI response appears in the chat window.

Additional features:

- Add emojis using the emoji picker
- Upload images
- Send messages with attachments

---

## Project Structure

```
AI-ChatBot
│
├── index.html        # Chatbot UI layout
├── script.js         # Chatbot logic and API integration
├── styles.css        # UI styling
│
└── README.md         # Project documentation
```

---

## Future Improvements

- Add conversation history
- Add voice input
- Add multi-language support
- Connect chatbot with backend server
- Deploy chatbot as a website widget
- Improve chatbot response customization

---

## Security Note ⚠️

The **Gemini API key is currently used in the frontend code**.

For production applications, the API request should be handled through a **backend server** to protect the API key.

---

## Author

Kalyani Ankasala