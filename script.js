document.addEventListener("DOMContentLoaded", () => {

    console.log("JS Loaded");
    // create message element with dynamic classes and return it
    const createMessageElement = (content, ...classes) => {
        const div = document.createElement("div");
        div.classList.add("message", ...classes);
        div.innerHTML = content;
        return div;
    }
    // Create bot response using API
    const generateBotResponse = async (incomingMessageDiv) => {
        const messageElement = incomingMessageDiv.querySelector(".message-text");

        const requestOptions = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            { text: userData.message },
                            ...(userData.file?.data ? [{
                                inline_data: {
                                    mime_type: userData.file.mime_type,
                                    data: userData.file.data
                                }
                            }] : [])
                        ]
                    }
                ]
            })
        };
        try {
            // fetch bot response from API
            const response = await fetch(API_URL, requestOptions);
            const data = await response.json();
            if (!response.ok) throw new Error(data.error.message);
            // Extract and display bot response
            const apiResponseText = data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g, "$1").trim();
            messageElement.innerText = apiResponseText;
        } catch (error) {
            // Handle error in API response
            console.log(error);
            messageElement.innerText = error.message;
            messageElement.style.color = "#ff0000";
        } finally {
            // Reset users file data, removing thinking indicator and scroll chat to bottom
            userData.file = {};
            incomingMessageDiv.classList.remove("thinking");
            chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });
        }
    }
    // Handle outgoing user messages
    const handleOutgoingMessage = (e) => {
        e.preventDefault();
        userData.message = messageInput.value.trim();
        messageInput.value = "";
        messageInput.style.height = "auto";
        fileUploadWrapper.classList.remove("file-uploaded");
        messageInput.dispatchEvent(new Event("input"));
        // Create and display user message
        const messageContent = `<div class="message-text"></div>
                                 ${userData.file.data ? `<img src="data:${userData.file.mime_type};base64,
                                 ${userData.file.data}"class="attachment"/>` : ""}`;
        const outgoingMessageDiv = createMessageElement(messageContent, "user-message");
        outgoingMessageDiv.querySelector(".message-text").textContent = userData.message;
        chatBody.appendChild(outgoingMessageDiv);
        chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });

        // Simulate bot response with thinking indicator after a short delay
        setTimeout(() => {
            const messageContent = `<svg class="bot-avatar" xmlns="http://www.w3.org/2000/svg" width="3em" height="3em" viewBox="0 0 20 20">
                    <g fill="currentColor">
                        <path d="M2 5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H9l-3 3v-3H4a2 2 0 0 1-2-2z" />
                        <path
                            d="M15 7v2a4 4 0 0 1-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                    </g>
                </svg>
                <div class="message-text">
                    <div class="thinking-indicator">
                        <div class="dot"></div>
                        <div class="dot"></div>
                        <div class="dot"></div>
                    </div>
                </div>`;
            const incomingMessageDiv = createMessageElement(messageContent, "bot-message", "thinking");
            chatBody.appendChild(incomingMessageDiv);
            chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });
            generateBotResponse(incomingMessageDiv);
        }, 600);

    }
    const userData = {
        message: null,
        file: {
            data: null,
            mime_type: null
        }
    }


    const chatForm = document.querySelector(".chat-form");
    const messageInput = document.querySelector(".message-input");
    const initialInputHeight = messageInput.scrollHeight;
    const chatBody = document.querySelector(".chat-body");
    const sendMessageButton = document.querySelector("#send-message");
    const fileInput = document.querySelector("#file-input");
    const fileUploadWrapper = document.querySelector(".file-upload-wrapper");
    const fileCancelButton = document.querySelector("#file-cancel");
    const chatbotToggler = document.querySelector("#chatbot-toggler");
    const closeChatbot = document.querySelector("#close-chatbot");


    // API setup
    const API_KEY = "AIzaSyAkkY3qO6dml32v1_rna7WgUmO621qbkYU";
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${API_KEY}`;

    chatForm.addEventListener("submit", (e) => {
        e.preventDefault(); // STOP page reload

        const userMessage = messageInput.value.trim();

        if (!userMessage) return;

        handleOutgoingMessage(e);

        messageInput.value = "";
    });

    chatForm.addEventListener("input", () => {
        messageInput.style.height = `${initialInputHeight}px`
        messageInput.style.height = `${messageInput.scrollHeight}px`
        document.querySelector(".chat-form").style.borderRadius = messageInput.scrollHeight >
            initialInputHeight ? "15px" : "32px";
    });

    // Handle File input change and preview the selected file
    fileInput.addEventListener("change", () => {
        const file = fileInput.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            fileUploadWrapper.querySelector("img").src = e.target.result;
            fileUploadWrapper.classList.add("file-uploaded");
            const base64String = e.target.result.split(",")[1];

            // Store file data in userData
            userData.file = {
                data: base64String,
                mime_type: file.type
            }
            fileInput.value = ""; // Reset file input
        }
        reader.readAsDataURL(file);
    });
    // cancel file upload
    fileCancelButton.addEventListener("click", () => {
        userData.file = {};
        fileUploadWrapper.classList.remove("file-uploaded");
    });

    // Initialize Emoji Picker and handle emoji selection
    const picker = new EmojiMart.Picker({
        theme: "light",
        skinTonePosition: "none",
        previewPosition: "none",
        onEmojiSelect: (emoji) => {
            const { selectionStart: start, selectionEnd: end } = messageInput;
            messageInput.setRangeText(emoji.native, start, end, "end");
            messageInput.focus();
        },
        onClickOutside: (e) => {
            if (e.target.id === "emoji-picker") {
                document.body.classList.toggle("show-emoji-picker");
            } else {
                document.body.classList.remove("show-emoji-picker");
            }
        },
    });

    document.querySelector(".chat-form").appendChild(picker);

    sendMessageButton.addEventListener("click", (e) => handleOutgoingMessage(e))
    document.querySelector("#file-upload").addEventListener("click", () => fileInput.click());
    chatbotToggler.addEventListener("click", () => document.body.classList.toggle("show-chatbot"));
    closeChatbot.addEventListener("click", () => document.body.classList.remove("show-chatbot"));

});