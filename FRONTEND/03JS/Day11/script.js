//Sync:- order me chlna
//GEC ko call stack manage krta hai
//Async:- ek time pe multiple 

//setTimeout:- Delay

setTimeout(function x(){
console.log('hello guys, This is timeout 1')
},3000)
//5sec ke badd x function chala d0
setTimeout(function x(){
console.log('hello guys, This is timeout 2')
},5000)

setTimeout(function(){
    console.log('1');
},5000)
setTimeout(function(){
    console.log('2');
},2000)
setTimeout(function(){
    console.log('3');
},6000)

setTimeout(function(){
    console.log('hey')
},2000)
setInterval(function(){
    console.log('hello')
},3000) //har 1 seconds ke baad chalao

//Event loop Async tsak ko manage krta hai 

let response = fetch('https://jsonplaceholder.typicode.com/todos/1')
console.log(response)
//Promise:- Pending Resolved Rejected

let int = setInterval(function(){
    console.log('Interval');
},1000)

setTimeout(function(){
    clearInterval(int)
},5000)