// const user = {
//     name : 'Adarsh',
//     greet(){
//         console.log(this.name)
//     }
// }
// user.greet()

//Default Binding
// function show(){
//     this.name = "adarsh"
//     console.log(this)
// }
// show()

//using call()
// function introduce(){
//     console.log(this.name)
// }
// const person = {
//     name:"Adarsh"
// }
// introduce.call(person)

//using apply()
// function introduce(city, country){
//     console.log(`${this.name} from${city}`)
// }
// const person = {
//     name: 'Adarsh'
// }
// introduce.apply(person,[' Vaodara'])

//fix lost this
// const user = {
//     name: 'adarsh',
//     greet(){
//         console.log(this.name)
//     }
// }
// // const fn = user.greet //undefined
// const fn = user.greet.bind(user)
// fn();

//create an inheritance chain
// const animal = {
//     eats:true
// }
// const dog = Object.create(animal)
// console.log(dog.eats)

//prototype method
function Person(name){
    this.name = name;
}
Person.prototype.greet= function(){
    console.log(`hello bhai ${this.name}`)
}

const person1 = new Person('Advik')
person1.greet()