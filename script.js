const cards = [
    { name: "6", value: 6, red: "./pic/user/6.svg", black: "./pic/comp/comp6.svg" },
    { name: "7", value: 7, red: "./pic/user/7.svg", black: "./pic/comp/comp7.svg" },
    { name: "8", value: 8, red: "./pic/user/8.svg", black: "./pic/comp/comp8.svg" },
    { name: "9", value: 9, red: "./pic/user/9.svg", black: "./pic/comp/comp9.svg" },
    { name: "10", value: 10, red: "./pic/user/10.svg", black: "./pic/comp/comp10.svg" },
    { name: "J", value: 2, red: "./pic/user/J.svg", black: "./pic/comp/compJ.svg" },
    { name: "Q", value: 3, red: "./pic/user/Q.svg", black: "./pic/comp/compQ.svg" },
    { name: "K", value: 4, red: "./pic/user/K.svg", black: "./pic/comp/compK.svg" },
    { name: "A", value: 11, red: "./pic/user/A.svg", black: "./pic/comp/compA.svg" }
];

let userScore = 0;
let machineScore = 0;
let attempt = 0;
const maxAttempts = 3;

const btn = document.getElementById("btn");
const btn2 = document.getElementById("btn2");
const userCardEl = document.getElementById("userCard");
const machineCardEl = document.getElementById("machineCard");
const userBlock = document.getElementById("userBlock");
const machineBlock = document.getElementById("machineBlock");
const attemptEl = document.getElementById("attempt");
btn2.style.display = "none";

function init() {
    let name = prompt("What is your name?");
    if (!name || name.trim() === "") {
        name = "User";
    }
    document.getElementById("user").innerText = name;
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

function getRandomCard() {
    return cards[Math.floor(Math.random() * cards.length)];
}

function animateCard(element) {
    element.style.transform = "scale(1.08)";
    setTimeout(() => {
        element.style.transform = "scale(1)";
    }, 150);
}

function generate() {
    if (attempt >= maxAttempts) return;

    attempt++;
    attemptEl.textContent = `Спроба ${attempt} з ${maxAttempts}`;

    const userCard = getRandomCard();
    const machineCard = getRandomCard();

    userScore += userCard.value;
    machineScore += machineCard.value;

    document.getElementById("userScore").textContent = userScore;
    document.getElementById("machineScore").textContent = machineScore;
    userCardEl.style.backgroundImage = `url('${userCard.red}')`;
    machineCardEl.style.backgroundImage = `url('${machineCard.black}')`;
    animateCard(userCardEl);
    animateCard(machineCardEl);
    if (attempt === maxAttempts) {
        btn.style.display = "none";
        btn2.style.display = "inline-block";

        if (userScore > machineScore) {
            userBlock.classList.add("winner");
            machineBlock.classList.add("loser");
            setTimeout(() => alert("Ви перемогли!"), 300);
        } else if (machineScore > userScore) {
            machineBlock.classList.add("winner");
            userBlock.classList.add("loser");
            setTimeout(() => alert("Переміг комп'ютер!"), 300);
        } else {
            setTimeout(() => alert("Нічия!"), 300);
        }
    }
}

function reset() {
    userScore = 0;
    machineScore = 0;
    attempt = 0;

    document.getElementById("userScore").textContent = 0;
    document.getElementById("machineScore").textContent = 0;
    attemptEl.textContent = `Спроба 0 з ${maxAttempts}`;
    userCardEl.style.backgroundImage = "none";
    machineCardEl.style.backgroundImage = "none";
    userBlock.classList.remove("winner", "loser");
    machineBlock.classList.remove("winner", "loser");

    btn.style.display = "inline-block";
    btn2.style.display = "none";
}