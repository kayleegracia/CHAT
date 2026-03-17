function sendMessage() {
  let input = document.getElementById("chatInput");
  let message = input.value.trim();

  if (message === "") return;

  let chatBody = document.getElementById("chatBody");

  // pesan user
  let userMsg = document.createElement("div");
  userMsg.className = "message user";
  userMsg.textContent = message;
  chatBody.appendChild(userMsg);

  // balasan bot sederhana
  let botMsg = document.createElement("div");
  botMsg.className = "message bot";
  botMsg.textContent = "Pesan diterima: " + message;

  setTimeout(() => {
    chatBody.appendChild(botMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 500);

  input.value = "";
}