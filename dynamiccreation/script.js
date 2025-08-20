let form = document.querySelector("form");
let inputs = form.querySelectorAll("input[type='text']");
let main = document.querySelector("#main");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let card = document.createElement("div");
    card.classList.add("card");

    let profile = document.createElement("div");
    profile.classList.add("profile");

    let img = document.createElement("img");
    img.setAttribute("src", inputs[0].value);

    let h3 = document.createElement("h3");
    h3.textContent = inputs[1].value; // Name

    let h5 = document.createElement("h5");
    h5.textContent = inputs[2].value; // Profession

    let p = document.createElement("p");
    p.textContent = inputs[3].value; // Description

    profile.appendChild(img);
    card.appendChild(profile);
    card.appendChild(h3);
    card.appendChild(h5);
    card.appendChild(p);
    main.appendChild(card);

    form.reset(); // Clear the form inputs
});