// const five = document.querySelector("#five");
// const main = document.querySelector("main")

// five.addEventListener('click',(event)=>{
//     console.log(event.target)
// })

// main.addEventListener('click',(e)=>{
//     console.log(e.target);
// })

const main = document.querySelector("main")
// const box = document.querySelector(".box")
const btn = document.querySelector("button")
const timer = document.querySelector("#timer")
const scoree = document.querySelector("#scoree")

const overlay = document.querySelector("#overlay")

const box = document.createElement("div")
box.classList.add('box')

let interval;

let time = 0;
let score = 0;

let clicked = false;

const randomColor = () =>{
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g},${b})`;
}


const randomBox = () => {
    clicked = false;
    box.style.backgroundColor = randomColor()
    main.append(box)
    // time += 1;
    // timer.textContent = time;

    let mainH = main.clientHeight - box.offsetHeight;
    let mainW = main.clientWidth - box.offsetWidth;

    const rY = Math.random() * mainH;
    const rX = Math.random() * mainW;

    box.style.top = `${rY}px`
    box.style.left = `${rX}px`
}
btn.addEventListener("click", () => {

    clearInterval(interval);

    time = 0;
    timer.textContent = time;

    interval = setInterval(() => {
        randomBox();
        time++;
        timer.textContent = time;
    }, 1000);

    setTimeout(() => {
    clearInterval(interval);
    overlay.style.display = "flex";
        box.remove();
    setTimeout(() => {
        overlay.style.display = "none";
        time = 0;
        score = 0;
        timer.textContent = time;
        scoree.textContent = score;

    }, 3000);

}, 10000);
});

box.addEventListener("click", () => {
    if (clicked) return;
    clicked = true;
    score++;
    scoree.textContent = score;
});