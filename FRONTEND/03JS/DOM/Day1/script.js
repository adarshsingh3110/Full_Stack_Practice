//DOM:- Document Object Model - html - covert- object- javascript
//HTML - Manipulation
//Interactivity in html and css
windows.history.back()
windows.history.forward()

console.log(document)
//Browser:-DOM-document object model - document -events - domAPI
//-bom-browser object model -console - navigator -location -window -history
//-webAPI- -fetch -setTimeout -localStorage - webSocket
//-javascript- -variables -arrays -objects -promises -function -classes


//Browser is proportional to server -html(string) - parsing-convert -tree-DOM tree
//css(styling) - parse-convert- CSSOM- css object Model
//DOM tree + CSSOM tree = Render Tree

//MANIPULATION
// -Selection of your Element/tag

// only select first tag
// const h1 = document.querySelector('h1')
h1.textContent = "hey..."

//for selecting All tags
const h1 = document.querySelectorAll('h1')

//Nodelist-reload //html collection- live
const h1 = document.getElementsByTagName("h1");

const h1 = document.getElementById("Heading")

const h1 = document.getElementsByClassName("hey")

//hamesha
const h1 = document.querySelector(".hey")
const box = document.querySelector("#box")

//CHANGING OF HTML
//text change
//textContent
//innerText
//innerHTML -> pura structure ud jayega
h1.textContent = "polo";
// box.innerHTML = "ADARSH SINGH"
// document.body.innerHTML = "hellllooo kaaaa haaal chaaal"
box.style.color = "crimson"
box.style.padding = "40px"
box.style.display = "flex"
box.style.alignItems = "center"
box.style.gap = "16px"
console.log(h1)