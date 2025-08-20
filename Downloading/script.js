let bar = document.querySelector("#progress-bar");
let text = document.querySelector("#progress-text"); // Fixed selector
let button = document.querySelector("button");
let percentText = document.querySelector("#percentText");

let counter = 0;

button.addEventListener("click", function () {
    counter = 0;
    percentText.innerHTML = "Cancel"; // Clear previous message
    document.querySelector("h2").innerHTML="Downloading..."
    let c1 = setInterval(function () {
        if (counter < 100) {
            counter++;
            bar.style.width = `${counter}%`;
            text.textContent = `${counter}%`; // Update progress text
        } else {
            clearInterval(c1);
            percentText.innerHTML = "completed!";
            document.querySelector("h2").innerHTML="Download completed"
        }
    }, 30);
});
