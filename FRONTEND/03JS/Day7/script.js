//objects:-refernce data type used to store multiple data in one variable in key value pairs
var a = {
    name: 'Adarsh',
    age: 18,
    city: 'Vadodara'
}
console.log(a)

var obj = {
    username: 'adarsh',
    age:20,
    city:'chapra'
}
console.log(obj.username)
console.log(obj.age)
console.log(obj.city)

// CRUD
var user = {
    name: 'adarsh',
    age:20,
    marks:88,
    isSingle:true,
    batch: 'Cohort 3.0'
}
read
console.log(user.age)
update
user.city = 'vadodara'
user.isSingle = false
console.log(user)
delete
delete user.marks
delete user.batch
console.log(user)

console.log(Object.keys(user))
console.log(Object.values(user))
console.log(Object.entries(user))

// var username = prompt('Enter name')
// var age = Number(prompt('Enter age'))
// var city = prompt('Enter city')

// var obj = {username,age,city}
// console.log(obj);

// var user = {
//     name: 'Rohit Sharma',
//     age : 39,
//     team : 'India',
//     isMarried: true,
//     skills:['Batting','Dancing','Fielding'],
//     spouse:{
//         name:'Ritika sajdeh',
//         profession:'Buisness',
//         age:35
//     }
// }
// // console.log(user.skills[0]);
// console.log(user.spouse.name)

// var user = {
//     name: 'Adarsh Singh',
//     age:20,
//     isHandsome:true,
//     skills:['HTML','CSS','JS'],
//     college:{
//         name:'Parul University',
//         totalStudent:200,
//         courses:['WEB DEV','DATA SCIENCE','CAMPUS PLACEMENT']
//     }
// }
// // console.log(user)
// // console.log(user.name)
// // console.log(user.college.courses[0])
// console.log((user.college.totalStudent-user.age) + "-" +user.college.courses[2]);

// var obj = {
//     name: "Chitthi",
//     ram:'20mb',
//     age:1,
//     isWorking: false,
//     skills:['fight','walk','dance'],
//     creator:{
//         name:'vashi',
//         age:30,
//         isIntelligent:true
//     },
//     sayHi:function(){
//         console.log('Hello I am Chitthi Robot.')
//     }
// }
// var obj = {
//     user: 'adarsh',
//     greet: function(a){
//         console.log('Good Morning...',a)
//         return 20
//     }
// }
// obj.greet('Adarsh')
// console.log(obj.greet())

// var maths = {
//     add:(a,b)=>{
//         return a + b
//     },
//     sq:(a)=>{
//         return a*a
//     },
//     cube:(a)=>{
//         return a*a*a
//     },
//     mul:(a,b)=>{
//         return a*b
//     },
// }
// console.log(maths.add(20,30))
// console.log(maths.sq(5))
// console.log(maths.cube(7))
// console.log(maths.mul(10,6))

// var user = {
//     greet:(a)=>{
//         console.log('hello',a)
//     }
// }
// console.log(user.greet('adarsh'))

// var myage = 35
// var obj = {
//     name:'Adarsh',
//     age:myage > 25 ? myage:33
// }
// console.log(obj)

// var arr = [10,20,30]
// arr['name'] = 'Adarsh'
// console.log(arr)

// var user = {
//     name : 'Adarsh',
//     city: 'Vadodara'
// }
// user['name'] = 'Adarsh singh'
// console.log(user)
//array-> Object, sequential
//object-> object, named

// var obj = {
//     name: 'adarsh',
//     age:20
// }
// obj['city'] = 'chapra'
// console.log(obj)

// const groom = {
//     name:'selmon',
//     age:60
// }
// const bride = {
//     name:'Kat',
//     age:42
// } 
// groom.name = 'vicky'
// console.log(groom.name, 'Weds' , bride.name)

// const user = {
//     name: 'adarsh',
//     age: 20,
//     city: 'patna'
// }
// Object.seal(user)
// user.name = 'Adarsh singh'
// console.log(user)
// user.isSingle = true
// console.log(user)
// Object.freeze(user)
// user.name = 'adarsh'
// console.log(user)

// const arr = [10,20,30]
// Object.seal(arr)

// arr[3] = 99
// console.log(arr)

//destructuring
var arr = [11,22,33,44]
// var a = arr[0]
// var b = arr[1]
// var c = arr[2]
var[a,b,c,d] = arr
console.log(a) 

var arr = ['adarsh', 'akash','harsh', 'manjit','anup']
var[a,b,...c] = arr
console.log(c)

let obj = {
    name:'Adarsh',
    age: 20,
    batch:'Cohort 3',
    city:'patna'
}
var {name,...b} = obj
console.log(b)

var arr = [10,20,30,40]
// var arr2 = arr
// arr2.push(99)
// console.log(arr2)
// console.log(arr)
var arr2=[...arr]
arr2.push(90)
console.log(arr)
console.log(arr2)

//shallow copy
// var obj = {
//     name:'Adarsh',
//     age:'20',
//     marks:96
// }
// // var obj2 = obj
// var obj2 = {...obj}
// obj2.name = 'Adarsh Singh'
// console.log(obj)
// console.log(obj2)

// var obj = {
//     name: 'Adarsh',
//     age:20,
//     marks:98,
//     college:{
//         name:'Parul University',
//         studnet: 50000
//     },
//     skills:['HTML','CSS','JS']
// }
// var obj2 = {...obj}
// obj2.skills.push('React')
// console.log(obj2)
// console.log(obj)

//Deep copy
// var a = 10
// var b = JSON.stringify(a)
// console.log(typeof b);

// var original = {
//     name: 'Adarsh',
//     age:20,
//     marks:98,
//     college:{
//         name:'Parul University',
//         studnet: 50000
//     },
//     skills:['HTML','CSS','JS']
// }
// var s = JSON.stringify(original)
// var copy = JSON.parse(s)
// copy.name = 'Adarsh singh'
// copy.college.name = 'IIT'
// console.log(copy)
// console.log(original)

//structuredClone:- new method for deep copy
var arr = [10,{name:'Adarsh',age:21},30]
var str = JSON.stringify(arr)
var arr2 = JSON.parse(str)
arr2[1].name = 'Adarsh Singh'
console.log(arr)
console.log(arr2)