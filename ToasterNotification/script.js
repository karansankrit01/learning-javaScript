let toaster = document.querySelector("#toast");

function createToaster(config) {
    return function (notification) {
        let parent = document.createElement("div");
        parent.className = "parent p-2 flex flex-col items-start";
        let div = document.createElement("div");
        div.className =
            `inline-block ${config.theme === "dark" ? "bg-gray-800 text-white" : "bg-gray-100 text-black"} px-6 py-3 rounded shadow-lg pointer-events-none
            ${config.positionX === "right" ? "right-5" : "left-5"}
            ${config.positionY === "top" ? "top-10" : "bottom-10"}`;

        div.textContent = notification;
        parent.appendChild(div); // Correct: append div to parent
        document.body.appendChild(parent); // Append parent to body

        setTimeout(() => {
            if (parent.parentNode) {
                document.body.removeChild(parent); // Remove parent, not div
            }
        }, config.duration * 1000);
    };
}

let toast = createToaster({
    positionX: "right",
    positionY: "top",
    theme: "dark",
    duration: 3,
});
toast("this is a dummy notification");
setTimeout(()=>{
    toast("Karranrajput01 accepted your request");
},2000);