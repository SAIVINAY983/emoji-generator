const emojis = ["😀", "😂", "😍", "😎", "🤩", "🥳", "😜", "😇", "🔥", "👍"];

const button = document.getElementById("btn");
const emojiDiv = document.getElementById("emoji");

button.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * emojis.length);
    emojiDiv.textContent = emojis[randomIndex];
});
