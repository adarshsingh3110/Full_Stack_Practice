// let obj = {
//     name:'Adarsh',
//     age:20,
//     address: "Vadodara",
//     company: "Google"
// }
// let fn = ({name, company}) => {
//     console.log(name, company)
// }
// fn(obj)

// let a = 990
// let print = ()=>{
//     console.log(a);
// }
// let ab = ()=>{
//     let a = 80;
//     print()
// }
// ab();

// console.log(window)
// console.log(React)

// let h1 = document.createElement("h1");
// h1.textContent = "hello";

// //react dom, virtual dom--
// let rh1 = React.createElement('h1',null, React.createElement("span", {}, "i m under h1") );
// console.log("real dom->", h1);
// console.log("virtual dom->", rh1);
// // document.body.append(rh1)

// let realDomElem = document.querySelector("#root");
// let rootOfReact = ReactDOM.createRoot(realDomElem);
// rootOfReact.render(rh1)


import{a,sum} from "./main.js";
console.log(a);
let ans = sum(30,40);
console.log(ans);

let realDomElem = document.querySelector("#root");

let div = React.createElement('div', {}, 
 React.createElement("h1",{},React.createElement("span", {}, "i m span")),
 React.createElement("p",{},React.createElement("span", {}, "Hello, How are you")),
);


ReactDOM.createRoot(realDomElem).render(div);