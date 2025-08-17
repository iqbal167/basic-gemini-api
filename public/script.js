const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

let thinkingMessage = null; // To store the "Thinking..." message element

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  // Append user message
  appendMessage('user', userMessage);
  input.value = '';

  // Append "Thinking..." message
  thinkingMessage = appendMessage('bot', 'Gemini is thinking...');

  // Send message to backend
  sendMessageToBackend(userMessage);
});

async function sendMessageToBackend(message) {
  try {
    const response = await fetch('/api/chat', {

      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages: [{ role: 'user', content: message }] }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, body: ${errorText}`);
    }

    const data = await response.json();
    console.log('Response from backend:', data); // Debugging: Log the entire response

    // Replace "Thinking..." message with the actual response
    if (data.result) {
      console.log('Gemini response:', data.result);

      thinkingMessage = appendMessage('bot', data.result);
    } else {
      thinkingMessage.textContent = 'Sorry, no response received.';
    }
  } catch (error) {
    thinkingMessage.textContent = 'Failed to get response from server.';
  }
}

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
