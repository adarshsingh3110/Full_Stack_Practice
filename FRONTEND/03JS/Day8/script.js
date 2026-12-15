//JS :- single threaded  (sync) scripting language


var a = 10
var b = 20
var c = a+b
console.log(c)

//EC(execution context) :- aisi jagah janha code run krta hai
//Global execution context(GEC):- -memory creation -code execution
//memory:-var a , var b, var c
//code execution :- a=10,b=20,c=a+b 10 +20=30 cl(c)=30 ,chize sync me chlti hai, ek time pe ek hi chlti hai to ye single threaded hai

// var a = 10
var b = 20
function add(){
    var c =  a + b 
    console.log(c);
}
add()
//memory creation:- var a = undefined, 
// var b = undefinde, add = {..}
//code execution : a = 10, b = 20
//FEC(function execution):
//- memory:- var c = undefined
//-code execution:- c = a + b= 10 +20..cl(c)=30

//stack :- LIFO(Last in First out)
//Call Stack :- sare code ko run krne ke liye ready rhta hai
//-sabse phle isme GEC jayega

// var user = 'Adarsh'
// var age = 24

// function greet(){
//     var gender = 'male'
//     console.log('hello sir')
//     return 20
// }
// console.log(greet())

//memory creation:- var user= undefined, var age = undefined , greet={...}
//code execution: user = Adarsh, age = 24 fir se grret ke liye memory and code execution
//memory : var gender = male
//code execution: - hello sir - cl(20)

//hoisting
console.log(a); //undefined
var a = 10
console.log(a);

console.log(a)
console.log(b) // cant access b before initialization

//TDZ:-TEMPORAL DEAD ZONE(b)(let,const)

var a = 10
let b = 20

console.log(a)
console.log(b)
console.log(c)

const c = 50


// var user = 'Adarsh'
// function greet(){
//     var age = 20

//     function sayHi(){
//         console.log('your age is',age);
//     }
//    sayHi()
// }
// greet()


//lexical scope
// function outer(){
//     var user = 'adarsh'
//      function inner(){
//         console.log('username is ', user);
//     }
//     inner()
   
// }
//  outer()


// function parent(){
//     var user = 'Adarsh'
//     function child(){
//         var childName = 'aaaa..'
//         console.log('parent -', user)
//         console.log('child -',childName)

//         function grandChild(){
//             var grandChild = 'bbb'
//              console.log('parent -', user)
//         console.log('child -',childName)
//         console.log('grandchild-', grandChild)
//         }
//         return grandChild
//     }
//     // child()
//     return child
// }
// // parent()
// // console.log(parent)
// // var output = parent()
// // output()
// parent()()()

//closure
// function counter(){
//     var count = 0
//     return function(){
//         count++
//         console.log(count)
//     }
// }
// var inc = counter()
// inc()
// inc()
// inc()


// function createBankAccount(){
//     let balance = 0;
//     return {
//         deposit(amount) {balance += amount; return balance;},
//         getBalance() {return balance;}
//     };
// }
// const acc = createBankAccount()
// acc.deposit(1000)
// console.log(acc.getBalance());

// function users(){
//     var username = 'Adarsh'
//     var obj = {
//         changeUser: function(){
//             username = a
//         },
//         getUser:function(){
//             return username
//         }
//     }
//     return obj
// }
// var out = users()
// console.log(out.getUser());