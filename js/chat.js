// chat with OpenAI about Fram (via local server proxy)
document.addEventListener("DOMContentLoaded", () => {
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatMessages = document.getElementById("chat-messages");
  const sendButton = document.getElementById("chat-send");

  if (!chatForm || !chatInput || !chatMessages) return;

  // send on Enter, new line on Shift+Enter
  chatInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      chatForm.requestSubmit();
    }
  });

  chatForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const message = chatInput.value.trim();
    if (!message) return;

    hideError(chatMessages);
    addMessage(chatMessages, message, "user");
    chatInput.value = "";

    const loadingEl = showLoading(chatMessages);
    setChatLoading(true, sendButton, chatInput);

    try {
      const reply = await sendToOpenAI(message);
      loadingEl.remove();
      addMessage(chatMessages, reply, "assistant");
    } catch (err) {
      loadingEl.remove();
      console.error("Chat error:", err);
      showError(chatMessages, err.message);
    } finally {
      setChatLoading(false, sendButton, chatInput);
    }
  });
});

function addMessage(container, text, type) {
  const div = document.createElement("div");
  div.className = `chat-message chat-message--${type}`;
  div.textContent = text;
  container.appendChild(div);
  div.scrollIntoView({ behavior: "smooth", block: "end" });
}

function showLoading(container) {
  const loading = document.createElement("div");
  loading.className = "chat-loading";
  loading.setAttribute("aria-busy", "true");
  loading.textContent = "...";
  loading.id = "chat-loading";
  container.appendChild(loading);
  return loading;
}

function showError(container, message = "") {
  const existing = container.querySelector(".chat-message--error");
  if (existing) return;

  const isQuota =
    message.toLowerCase().includes("quota") ||
    message.toLowerCase().includes("billing");

  const error = document.createElement("div");
  error.className = "chat-message chat-message--error";
  error.setAttribute("role", "alert");
  error.textContent = isQuota
    ? "OpenAI quota exceeded. Add billing or credits at platform.openai.com, then try again."
    : "Falied to connect. Wait and try again later.";
  container.appendChild(error);
}

function hideError(container) {
  const error = container.querySelector(".chat-message--error");
  if (error) error.remove();
}

function setChatLoading(isLoading, sendButton, chatInput) {
  if (sendButton) sendButton.disabled = isLoading;
  if (chatInput) chatInput.disabled = isLoading;
}

// call our local API (server.js forwards to OpenAI)
async function sendToOpenAI(userMessage) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: userMessage }),
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    throw new Error("Invalid response from server");
  }

  if (!response.ok) {
    throw new Error(data.error || "API request failed");
  }

  if (!data.reply) {
    throw new Error("No reply from API");
  }

  return data.reply;
}
