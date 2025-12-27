const chatBody = document.getElementById("chat-body");
const input = document.getElementById("userInput");

addMsg("Bot", "Hello! 👋 Ask about courses, fees, or contact.");

input.addEventListener("keypress", function(e) {
  if (e.key === "Enter" && input.value !== "") {
    let userText = input.value;
    addMsg("You", userText);
    reply(userText.toLowerCase());
    input.value = "";
  }
});

function addMsg(sender, text) {
  let div = document.createElement("div");
  div.innerHTML = `<b>${sender}:</b> ${text}`;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function reply(msg) {
  let answer = "Sorry, I didn't understand.";

  if (msg.includes("course")) {
    answer = "We offer Programming, Exams & Career courses.";
  } else if (msg.includes("fees")) {
    answer = "Fees depend on course. Please contact us.";
  } else if (msg.includes("contact")) {
    answer = "Email: smartlearn@gmail.com";
  } else if (msg.includes("help")) {
    answer = "Try: courses, fees, contact";
  }

  setTimeout(() => addMsg("Bot", answer), 500);
}
