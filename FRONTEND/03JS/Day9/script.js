// console.log(this);
//Browser Api :- DOM,Locations,localstorage, setInterval,setTimeout,history api,fetch api
var obj = {
    firtsName : 'Adarsh',
    lastName : 'Singh',
    age:22,
    sayHi : function(){
        console.log(this)
    }
}
obj.sayHi()

// function abc(){
//     console.log(this)
// }
// abc()

//syntax error
//reference error
//type error
// var a = 10
// console.log(a)
// console.log(10 + 20)

// const b = 20
// b = 30
//reference error
//  function abc(){
//     var a = 29
//  }
//  console.log(a)

//range error
// const arr = new Array[-1]

// 'use strict'
// a = 10
// let a = 10
// console.log(a);

// 'use strict'
// var a = 10
// var a = 20
// console.log(a);

// 'use strict'
function abc(){
    console.log(this)
}
abc()

var obj = {
    firstName: 'Adarsh',
    lastName: 'Singh',
    age:21,
    // getIntro: function(){
    //     console.log(this.firstName + " ",this.lastName)
    // }
    //  getIntro:()=>{  // lexical this
    //     console.log(this)
    getIntro: function(){
        const sayName = ()=>{
            console.log(this.firstName);
        }
        sayName()
    }
    }

// obj.getIntro()

// var btn = document.querySelector('button')
// btn.addEventListener('click',function(){
//     // console.log('hello');
//     console.log(this.tagName)
// })

// var obj = {
//     name:'Adarsh',
//     age:20,
//     company:{
//         name:'shreyians',
//         isGood: true,
//         greet:function(){
//             console.log(this.name);
//         }
//     }
// }
// obj.company.greet()
//function sharing:- call apply and bind(explicit binding)
// var student1 = {
//     firstName : 'Adarsh',
//     lastName : 'Singh',
//     getIntro : function(city,state){
//         console.log(`${this.firstName} ${this.lastName}, ${city} (${state})`);
//     }
   
// }
// var student2 = {
//     firstName : 'Sonal',
//     lastName : 'Singh', 
// }
// var student3 = {
//     firstName : 'Anant',
//     lastName : 'Singh', 
// }
//call
student1.getIntro('Chapra','Bihar')
student1.getIntro.call(student2,'Chapra','Bihar')

//apply
student1.getIntro.apply(student2,['Chapra','BR'])
student1.getIntro.apply(student3,['Jhansi','Up'])

//bind
var out = student1.getIntro.bind(student3,'Mokama','BR')
out()

//Prototype: har javascript object ke andar ek chupa hua link hota hai jo kisi doosre object ko point krta hai.uss doosre object ko bolte hain uska prototype.
// obj func arr ke sath milta hai 
// var  arr = [10,20,30,40]
var company = {
    name:'Shreyians',
    foundingYear:2022,
    students:'Very Good',
    saySlogan: function(){
        console.log("We teach what matters");
    }
}

var user = {
    name:'Adarsh',
    age:21
}
// console.log(user.__proto__)
//dont use this
user.__proto__ = company
console.log(user.foundingYear)
