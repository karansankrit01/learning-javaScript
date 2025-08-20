let alert = document.querySelector("#alert-banner");
let close = document.querySelector("#close-alert");
let sec = 3;

close.textContent = sec;
let countdown = setInterval(function () {
    sec--;
    if (sec > 0) {
        close.textContent = sec;
    } else {
        clearInterval(countdown);
        if (alert) {
            alert.style.display = "none";
        }
    }
}, 1000);