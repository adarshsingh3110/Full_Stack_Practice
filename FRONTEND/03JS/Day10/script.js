// console.log(this)

// 'use strict' - this ki value undefined
// function a (){
//     console.log(this)
// }
// a()

// let hero = {
//     fname:'adarsh',
//     lname: 'singh',
//     age:20,
//     getIntro(){
//         console.log(this.fname,this.lname);
//     }
// }
// hero.getIntro()

// let place = {
//     placeName: 'Office',
//     behavior: 'professional',
//     sayHello:function(){
//         const insidePlace = {
//             placeName: 'Meeting Room',
//             behavior: 'Roasting',
//             sayHi:function(){
//                 console.log(this);
//             }
//         }
//         insidePlace.sayHi()
//     }
// }
// place.sayHello()

//OOPs
//pascal case
function CreateSongs(){
   this.songName = 'Cry foe me'
   this.albumName = 'Hurry up tomorrow'
   this.singer = 'Weeknd'
   this.duration = 3.5
   this.isLiked = true
}
let song1 = new CreateSongs()
console.log(song1)

function CreateBook(bookName ,author ,pages){
    this.bookName = bookName
    this.authorName = author
    this.pages = pages
    this.getfrontPage = function(){
        console.log("Book Name: ", this.bookName)
        console.log('Author Name: ', this.authorName)
        console.log('Pages: ', this.pages)
    }
}
let book1 = new CreateBook('HP-Prisoner of Azkaban','JK Rowling', 760)
let book2 = new CreateBook('Rich Dad Poor Dad','Robert kiyosaki',540)
// console.log(book1)
// console.log(book2)
book1.getfrontPage()
book2.getfrontPage()

function MakeStudents(fName,lName,contact,isVerified){
    this.fName = fName;
    this.lName = lName;
    this.contact =contact;
    this.isVerified = isVerified;
    this.showProfile = function(){
        if(this.isVerified){
        console.log(`Name:- ${this.fName} ${this.lName}, Contact:- ${this.contact}`);
        } else {
            console.log('user not verified');
        }
    }
}
let s1 = new MakeStudents('Adarsh','Singh',12345,true)
let s2 = new MakeStudents('Manjeet','Sharma',54321,true)
let s3 = new MakeStudents('Anup','Rai',67891,false)
let s4 = new MakeStudents('Sumit','Singh',16789,true)
s1.showProfile()
s2.showProfile()
s3.showProfile()
s4.showProfile()

// class MakeStudents{
//     constructor(fName,lName,contact,isVerified){
//     this.fName = fName;
//     this.lName = lName;
//     this.contact =contact;
//     this.isVerified = isVerified;
//     }

//     showProfile = function(){
//        if(this.isVerified){
//         console.log(`Name:- ${this.fName} ${this.lName}, Contact:- ${this.contact}`); 
//         } else {
//            console.log('user not verified');
//         }
//     }
// }

// let s1 = new MakeStudents('Adarsh','Singh',9879,true)
// let s2 = new MakeStudents('Manjeet','Sharma',54321,true)
// let s3 = new MakeStudents('Anup','Rai',67891,false)
// let s4 = new MakeStudents('Sumit','Singh',16789,true)
// s1.showProfile()
// s2.showProfile()
// s3.showProfile()
// s4.showProfile()

// let papa ={
//     fname:'Rajesh',
//     lname:'Singh',
//     shop:"Adarsh Hardware and Paint Ghar"
// }
// let beta ={
//     fname:"Adarsh",
//     lname:"Singh"
// }

// beta.__proto__ = papa
// console.log(beta.shop)

class User{
    constructor(fname,lname,contact){
        this.fname = fname
        this.lname = lname
        this.contact = contact
    }
    greetUser(){
        console.log(`Welcome ${this.fname} ${this.lname}`);
    }
}
class Admin extends User{
    constructor(fname,lname){
            super(fname,lname)
            this.accessAdminPanel = true
    }
    addCourse(){
        console.log('New Course Added')
    }
    removeAllCourses(){
        console.log("All Courses Removed")
    }
}
let u1 = new User('Adarsh','singh',12235)
let u2 = new Admin('Adarsh','singh',12235)

u2.addCourse()
u1.greetUser()
u2.greetUser()