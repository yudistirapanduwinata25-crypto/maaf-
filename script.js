
"use strict";

const openBtn = document.getElementById("openBtn");
const message = document.getElementById("message");

openBtn.addEventListener("click", () => {

    const isOpen = message.classList.toggle("show");

    if (isOpen) {

        openBtn.textContent = "Close Message";

        setTimeout(() => {
            message.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 150);

    } else {

        openBtn.textContent = "Read My Message";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

});
