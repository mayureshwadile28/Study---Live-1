// --- DOM Elements ---
const landingPage = document.getElementById('landing-page');
const profileSection = document.getElementById('profile-section');
const mainApp = document.getElementById('main-app');
const profileForm = document.getElementById('profile-form');
const themeToggleButton = document.getElementById('theme-toggle');
const personalBtn = document.getElementById('personal-btn');
const inviteBtn = document.getElementById('invite-btn');
const pdfBtn = document.getElementById('pdf-btn');
const aiChatBtn = document.getElementById('ai-chat-btn');
const personalSectionView = document.getElementById('personal-section');
const pdfView = document.getElementById('pdf-view');
const aiChatView = document.getElementById('ai-chat-view');
const pdfUpload = document.getElementById('pdf-upload');
const pdfList = document.getElementById('pdf-list');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const chatBox = document.getElementById('chat-box');


// --- Google Sign-In ---
// This function is called by the Google Sign-In button
// In a real app, you would get user info from the googleUser object
function onSignIn(googleUser) {
    console.log('User signed in.');
    // For now, just hide landing and show profile
    landingPage.style.display = 'none';
    profileSection.style.display = 'block';
}


// --- Profile Form ---
profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    console.log(`Profile saved for user: ${username}`);
    // Hide profile and show main app
    profileSection.style.display = 'none';
    mainApp.style.display = 'block';
});


// --- Theme Switcher ---
themeToggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    console.log('Theme toggled.');
});


// --- Navigation ---
personalBtn.addEventListener('click', () => {
    personalBtn.classList.add('active');
    inviteBtn.classList.remove('active');
    // Hide other main sections if they exist
    personalSectionView.style.display = 'flex';
    pdfView.style.display = 'none';
    aiChatView.style.display = 'none';
});

inviteBtn.addEventListener('click', () => {
    inviteBtn.classList.add('active');
    personalBtn.classList.remove('active');
    // Hide personal section and show invite section (when it's created)
    personalSectionView.style.display = 'none';
    pdfView.style.display = 'none';
    aiChatView.style.display = 'none';
    console.log('Invite section would be shown here.');
});


// --- Personal Section Views ---
pdfBtn.addEventListener('click', () => {
    personalSectionView.style.display = 'none';
    pdfView.style.display = 'block';
    aiChatView.style.display = 'none';
});

aiChatBtn.addEventListener('click', () => {
    personalSectionView.style.display = 'none';
    pdfView.style.display = 'none';
    aiChatView.style.display = 'block';
});


// --- PDF Upload ---
pdfUpload.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
        const listItem = document.createElement('li');
        listItem.textContent = file.name;

        const summarizeBtn = document.createElement('button');
        summarizeBtn.textContent = 'Summarize (AI)';
        summarizeBtn.onclick = () => summarizePDF(file);

        listItem.appendChild(summarizeBtn);
        pdfList.appendChild(listItem);
        console.log(`PDF uploaded: ${file.name}`);
    } else {
        alert('Please select a valid PDF file.');
    }
});

async function summarizePDF(file) {
    // In a real app, you'd use a library like PDF.js to extract text.
    // For this example, we'll simulate it with a placeholder.
    console.log(`Summarizing ${file.name}...`);
    alert(`Getting summary for "${file.name}"...`);

    const fakeText = `This is a placeholder for the extracted text from ${file.name}. It would contain the full content of the PDF.`;
    const prompt = `Summarize the following text:\n\n${fakeText}`;

    const summary = await getAIChatResponse(prompt);

    // Display the summary. For now, we'll use an alert.
    alert(`Summary for ${file.name}:\n\n${summary}`);
}


// --- AI Chatbot ---
const API_KEY = 'YOUR_API_KEY'; // IMPORTANT: Replace with your actual API key
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

async function getAIChatResponse(prompt) {
    try {
        const response = await fetch(`${API_URL}?key=${API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            }),
        });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    } catch (error) {
        console.error('Error with AI Chatbot:', error);
        return 'Sorry, I encountered an error. Please try again.';
    }
}

sendBtn.addEventListener('click', async () => {
    const userMessage = chatInput.value.trim();
    if (userMessage) {
        appendMessage('You', userMessage);
        chatInput.value = '';
        const aiMessage = await getAIChatResponse(userMessage);
        appendMessage('AI', aiMessage);
    }
});

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendBtn.click();
    }
});

function appendMessage(sender, message) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('chat-message');

    if (sender === 'You') {
        messageElement.classList.add('user');
        messageElement.textContent = message;
    } else {
        messageElement.classList.add('ai');
        messageElement.textContent = message;
    }

    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight; // Scroll to bottom
}
