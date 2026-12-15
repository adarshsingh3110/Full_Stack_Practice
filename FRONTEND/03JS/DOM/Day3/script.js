// //Attributes and properties:
// // -setAttribute:-('AN','VALUE')-sets the attribute on element
// // -getAttribute:-('AN'):-get value of the attribute
// //-removeAttribute:-('AN'):- remove the attribute
// //- hasAttribute:-('AN'):- boolean isit-true else false
// // with data-*name,input.value

// //Attributes:-predefined keywords in HTML(id,class,src,alt,type,placeholder)

// const h3 = document.querySelector("#id1");

// let  res = h3.getAttribute("class")

// h3.setAttribute("width","200");

// console.log(h3.getAttribute("width"))

// h3.removeAttribute("class")

// console.log(h3.hasAttribute("width"))

// console.log(res)

// const userCard = document.querySelector("#user-card")
// console.log(userCard.getAttribute("data-user-id"));
// userCard.dataset.userId = "672"
// console.log(userCard.getAttribute("data-user-id"))

// const inp = document.querySelector("input")
// const btn = document.querySelector("button")

// btn.addEventListener('click',()=>{
//     console.log("this is a inp.value->",inp.value)
//     console.log("this is via attribute->",inp.getAttribute("value"))
// })

// //creating inserting and removing elements from dom
// //createElement
// //insertion:- appendChild-old append-new
// const main = document.querySelector('main')
// let footer = document.createElement('footer')
// const span = document.createElement("span");

// span.innerHTML = "hey i am <i>dynamic...</i>"
// // main.appendChild(footer)
// // main.appendChild(span)
// main.append(footer,span)

// main.removeChild(span)

//insertBefore
const main = document.querySelector('main')

// const box1 = document.querySelector(".box1")
// const box2 = document.querySelector(".box2")
// const box3 = document.querySelector(".box3")

const box1 = document.createElement("div")
const box2 = document.createElement("div")
const box3 = document.createElement("div")

box1.classList.add("box")
box2.classList.add("box")
box2.style.backgroundColor = "yellow"
box3.classList.add("box")
box3.style.backgroundColor = "blue"
main.append(box1,box2)
 //main.prepend(box3) //sabse phle insert karo ya place karo

main.insertBefore(box2, box1)

box1.before(box2)
//  box2.after(box1)
//  box1.replaceWith(box3)
// main.insertBefore(box3, box2)
//  main.replaceChild(box3, box1)
