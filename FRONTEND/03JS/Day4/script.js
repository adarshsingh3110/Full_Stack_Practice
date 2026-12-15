// function abc(){
//     console.log("Hello Adarsh");
// }
// abc()

// function walk(){
//     console.log('walking');
// }
// function sing(){
//     console.log('singing');
// }
// function dance(){
//     console.log('dancing');
// }
// walk()
// dance()
// sing()

// function greet(a){
//     console.log("Good Evening...",a);
// }
// greet("Adarsh")
// greet(10)
// greet(1)
// greet()

// function add(a,b){
//     console.log(a+b);
// }
// function sub(a,b){
//     console.log(a-b);
// }
// function mul(a,b){
//     console.log(a*b);
// }
// function div(a,b){
//     console.log(a/b);
// }
// function mod(a,b){
//     console.log(a%b);
// }
// add(20,30)
// mul(20,30)
// sub(30,20)
// div(20,10)
// mod(20,2)

// function greet(user, age){
//     console.log("Good Morning...", user);
//     if(age>=18){
//         console.log("You are welcome in party");
//     } else {
//         console.log("Not allowed");
//     }
// }
// greet("Adarsh", 20)
// greet("Aman", 17)

//types of functions
//Function declaration
function a1(){
    console.log('hello guys');
}
a1()

//Function expression :- hoisting not possible
var b1 = function(){
    console.log("Hello guys...")
}
b1()

//Arrow Function
var c1 = (a)=>{
    console.log("Hello Guys...",a)
}
c1("adarsh")

var c2 = (a)=> console.log("Hello guys 3",a);
c2("adarsh")

var c2 = (a,b) => console.log("Hello guys",a,b)
 
var c3 = a =>console.log("hello guys", a)
c3('adarsh')

aaa('ji')
function aaa(a){
    console.log("Hello adarsh",a);
}

var ccc =(b,a,c)=>console.log('helelel',a);
ccc(10,20,30)

//IIFE :- Immediately Invoked function expression

(function(){
    console.log("This is IIFE");
})()

// function faaa(){
//     var a = 10
//     if(true){
//         var b = 20
//         let c = 30
//         console.log(b,c);
//     }
//     console.log(b);
//     console.log(c);
// }
// faaa()

// (() => console.log('hello'))()

//return
// function aaa(){
//     console.log('hello');
//     return 10
// }
// console.log(aaa())

// function add(a, b){
//     return a+b
// }
// console.log(add(54,46));

// function hero(){
//     var a =10
//     var b = 20
//     var c = a+b
//     return c
// }
// console.log(hero())

// function permission(gen){
//     if(gen == 'F'){
//         return 'Welcome to Women Party'
//     } else {
//     return'welcome to Men party';
//     }
// }
// console.log(permission('F'));
// console.log(permission('M'));

// function add(a,b){
//     return a + b
// }
// console.log(add(10,20))

// function a(){
//     return 10
// }
// var b = function(){
//     return 20
// }
// var c = ()=>{
//     return 30
// }
// var d = ()=>{return 40}
// console.log(d());
// console.log(c());
// console.log(b());
// console.log(a());

//pure and impure functions
//pure function
// function sqrt(a){
//     return a*a
// }
// console.log(sqrt(5));
// console.log(sqrt(10));

//impure function
// var a = 10
// function abc(num){
//     a++
//     return a*num
// }
// console.log(abc(10));
// console.log(abc(10));

// function abc(a,b){
//     console.log('hello guys',a,b)
// }
// abc(10)
// abc(10,20,30)

//default parameter
// function greet(user = 'Sir', age = 20){
//     console.log('Welcome',user,"Your age is", age)
// }
// greet('Adarsh', 21)
// greet()
// greet('Manjit')
// greet('Anup')
// greet()

// function sayhi(u = 'Mam'){
//     console.log('Hello',u);
// }
// sayhi()
// sayhi('Sir')

// var sq = a => a*a;
// console.log(sq(20));
// function hero(){
//     console.log('Mai hoon hero')
// }
// function main(a){
//     console.log('This is a main function');
//     a() //callback
// }
// main(hero)

// function mainRoad(wid,cb){
//     console.log('This is Main road, total width of road is', wid);
//     cb()
//     // cb(wid/10)
// }
// function footpath(f = 10){
//     console.log('This is footpath and  width is', f)
// }
// mainRoad(80,footpath)

// function mainRoad(cb){
//     console.log('This is Main road');
//     cb()
// }
// mainRoad(function(){
//     console.log('Footpath');
// }
// )
// setInterval(function(){
//     console.log("I am Adarsh");
// }, 1000)

//first class functions:- not a type
// var a = function(){
//     console.log('hello');
// }
// function main(cb){
//     console.log('Main');
//     return cb
// }
// function side(){
//     console.log('side')
// }
// main(side)()

// function Parent(){
//     console.log('I am Parent');
//     function Child(){
//         console.log('I am Child');
//         return 40
//     }
//     return Child
// }
// // var ans = Parent()
// // ans()

// Parent()()

// function dada(){
//     console.log("I am dadaji");
//     function papa(){
//         console.log("I am papaJi")
//         function child(){
//             console.log("I am child");
//         }
//         return child
//     }
//     return papa
// }
// dada()()()