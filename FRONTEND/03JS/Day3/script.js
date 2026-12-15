// console.log('IF ke pahle');
// if(10>5){
//     console.log("hllo");
// }
// console.log("baad me");


//infinite loop
// var a = 0
// while(a<10){
//     console.log('hello');
// }

// var a = 1
// console.log('loop ke pehle');
// var a = 0;
// while(a<5){
//     console.log(a);
//     a++
// }
// console.log('loop ke baad me');

// var a = 0
// while(a<10){
//     console.log(a);
//     a++
// }

// var a = 10
// while(a>0){
//     console.log(a);
// a--
// }

// var num = Number(prompt('Enter number'));
// var a = 1
// while(a<=num){
//    if(a%2 == 0){
//     console.log(a);
//    }
//     a++
// }

//table
// var num = Number(prompt('Enter number'));
// var a = 1
// while(a<=10){
//     console.log(num +'X'+ a + '=', num * a);
//     a++
// }

// var a = 0
// do{
//     console.log(a);
//     a++
// } while(a<10)

// do{
//     var pass = prompt('Enter password')
// } while(pass!=123)
// console.log('Welcome!')

// //for loop
// for(var a = 0; a <10; a++){
//     console.log(a);
// }

// String
// Important:
// Strings are immutable.
// Methods don't change the original — they return a new string.

// var num = 10
// var a = 'adarsh'
 // "adarsh" // `adarsh`:-tampalte literal
// console.log(a+num);

// var age = 20
// var name = 'Adarsh'
// var gender = 'male'
// console.log(`hero's name is ${name} and his age is ${age} and he is a ${gender}`);

// Useful String Methods

// let s = "Hello, World!";
// console.log(s.length);                 // 13
// console.log(s.toUpperCase());          // "HELLO, WORLD!"
// console.log(s.toLowerCase());          // "hello, world!"
// console.log(s.indexOf("World"));       // 7 (position of "World")
// console.log(s.includes("Hello"));      // true
// console.log(s.slice(0, 5));            // "Hello"
// console.log(s.substring(7, 12));       // "World"
// console.log(s.replace("World", "JS")); // "Hello, JS!"
// console.log(s.split(", "));            // ["Hello", "World!"]
// console.log("   hi   ".trim());        // "hi"
// console.log("abc".repeat(3));          // "abcabcabc"
// console.log(s.startsWith("Hello"));    // true
// console.log(s.endsWith("!"));          // true
// console.log(s.charAt(0));              // "H"
// console.log(s[0]);                     // "H" (also works)

// var a = 1
// while(a<=10){
//     console.log(a);

//     if(a==3){
//         break;
//     }
//     a++
// }

// for(var a = 1; a<=10; a++){
//     if(a==5){
//         // break;
//         continue;   
//     }
//     console.log(a);
// }
// for(var a = 1; a<=50; a++){
//     if(a%3!=0){
//         continue;
//     }
//     console.log(a)
// }

//immutable
// var a = 'Adarsh Singh'
// var b = a.toUpperCase()
// console.log(b);

//Function
// function abc(){
//     console.log('Hello guys');
// }
// abc();

// function walk(){
//     console.log("walking");
// }
// function sing(){
//     console.log("singing");
// }
// function dance(){
//     console.log("Dancing");
// }
// walk()
// sing()
// dance()

// function sayhi(){
//     console.log('hello guys, Welcome');
// }
// sayhi()