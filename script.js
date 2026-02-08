//elements
const envelope = document.getElementById('envelope-container');
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");

const title = document.getElementById("letter-title");
const wakeUp = document.querySelector(".wakeUp");
const buttons = document.getElementById("letter-btn");
const finalText = document.getElementById("final-text");

//click envelope
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50)
})

//logic to make yes button grow
let yesScale = 1;

yesBtn.style.position = "relative";
yesBtn.style.transformOrigin = "center center";
yesBtn.style.transition = "transform 0.3s ease";

noBtn.addEventListener("click", () => {
    yesScale += 1.2; // زودت من 0.4 لـ 1.2 عشان يكبر بسرعة

    if (yesBtn.style.position !== "fixed") {
        yesBtn.style.position = "fixed";
        yesBtn.style.top = "50%";
        yesBtn.style.left = "50%";
        yesBtn.style.transform = `translate(-50%,-50%) scale(${yesScale})`;
        yesBtn.style.zIndex = "9999";
    } else {
        yesBtn.style.transform = `translate(-50%,-50%) scale(${yesScale})`;
    }
})

//Yes is clicked
yesBtn.addEventListener("click", () => {
    title.textContent = "Yipeeeee!";
    wakeUp.src = "images/sleeping.gif";
    document.querySelector(".letter-window").classList.add("final");
    buttons.style.display = "none";
    finalText.style.display = "block";
})