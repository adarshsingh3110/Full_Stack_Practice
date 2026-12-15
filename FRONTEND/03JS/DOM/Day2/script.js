console.log(document.childNodes)
const body = document.body
console.log(body.childNodes);
console.log(body.children)
//Nodelist- ye sabhi cheezo ko node me count karta hai
//sabhi cheeze jaise - blank spaces, whitespaces,line breaks
//HTML collection points only elements of HTML

const main = document.querySelector('main')
console.log(main.childNodes);
console.log(main.children)

//changing
const h1 = document.querySelector("h1");
const body = document.body
console.log(h1);

//textContent - only changes or update text
//innerText
//innerHTML

h1.textContent = "hey me update hogya hu via js"
h1.innerText = "hey.....<i>i am italic</>"
h1.innerHTML = "hey.....<i>i am italic</>"
console.log(body.innerText)
console.log(body.innerHTML)
console.log(body.textContent)

// body.style.color = "crimson"
// h1.style.fontSize = "50px"

const h1 = document.querySelector("#h1")
const div = document.querySelector("#div")
h1.textContent = "hey i am changed"
h1.style.color = "red"

//classes:- 1.classlist.add():- add class 
//  2.remove - delete
// 3.contain  - true/false
// 4.toggle - isexist- remove  isexistnot - add
// 5.replace - (class, New class)

// const isClass = h1.classList.contains('heading')
// h1.classList.replace("heading","newHead")

//toggle classes
h1.classList.toggle("heading")

// console.log(isClass)
div.classList.add('box')
