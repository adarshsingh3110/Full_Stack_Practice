//Array

var arr1 = [10,20,30,40,50,60,70]
var arr2 = ['Adarsh', 'Manjit', 'Anup']
arr1[0] = 30
console.log(arr1);
console.log(arr2[0]);
var arr3 =['Adarsh', 10, 10.5, true]
console.log(arr3);

var arr = [10,20,30,9,8,90,87,7,5,4,3]
console.log(arr.length)
console.log(arr.length-1);
console.log(arr[arr.length-1]);

let arr = [10,20,30]
arr[-1] = 99
console.log(arr);
console.log(typeof(arr));

//push - last me element add
//pop - last se element remove
//unshift-starting me element add
//shift- starting se element remove

// let arr = [10,20,30,40,50]
// console.log(arr);
// arr.push(99)
// arr.push(100)

// console.log(arr);
// arr.pop()
// arr.pop()
// console.log(arr);

// arr.unshift(1)
// arr.unshift(2)
// console.log(arr);
// arr.shift()
// arr.shift()
// console.log(arr);

// var arr = [15,45,78,90,78]
// arr.shift() //[45,78,90,78]
// arr.shift() //[78,90,78]
// arr.unshift(99) //[99,78,90,78]

// arr.pop() //[99,78,90]
// arr.pop() //[99,78]

// arr.push(89) //[99,78,89]

// arr.unshift(67) //[67,99,78,89]
// arr.push(89) //[67,99,78,99,89]

// arr.unshift(1) //[1,67,99,78,99,89]

// console.log(arr);
// console.log(arr[3]); //78

// arr.splice(startindex,deletecount,new element)
// var arr = [11,22,33,44,55]
// // arr.splice(1,2)
// // console.log(arr);
// arr.splice(1,1,99,88)
// console.log(arr);

// var arr = ['aman','bijoy','chandu','dev','ekansh','adarsh']
// arr.splice(3,2,'anup','manjit')
// console.log(arr);
// console.log(arr.length);
// console.log(arr[arr.length-1]);

// var arr = [10,20,30,40]
// arr[10] = 100
//console.log(arr);
// console.log(arr.length); //11

// var arr = [10,20.5,30,"adarsh",[11,22,33]]
// console.log(arr[4][1]);

// var arr = [
//     [10,20,30,40],
//     [11,22,33,44],
//     [99,88,77,66]
// ]
// console.log(arr[2][2] + arr[0][1] + arr.length);// 77 + 20 + 3 = 100

// var arr = [10,20,30,40]
//  arr.reverse()
// console.log(arr);

// var arr = [6,3,7,1,2]
// arr.sort()
// console.log(arr);

// var arr = [45,10,89,100,5,30,9]
// arr.sort((a,b)=>a-b)
// arr.sort((a,b)=>b-1)
// console.log(arr);

// var arr = [55,88,22,99,11]
// arr.push(77) // 55,88,22,99,11

// arr.unshift(66) // [66,55,88,22,99,11]
// arr.unshift(33) // [33,66,55,88,22,99,11]

// arr.push(88) // [33,66,55,88,22,99,11,88]
// arr.shift(33) // [66,55,88,22,99,11,88]

// arr.reverse() // [88,11,99,22,88,55,66]
// arr.sort((a,b)=>a-b) // [11,22,55,66,88,88,99]

// arr.reverse() // [99             ,88,88,66,55,22,11]

// console.log(arr[1]); //88

// var arr = [10,20,30,40]
// // for(let a = 0; a<arr.length; a++){
// //     console.log(arr[a]);
// // }
// for(value of arr){
//     console.log(value);
// }

// var arr =[]
// for(let a = 0; a < 50; a++){
//     if(a % 2 == 0){
//         arr.push(a)
//     }
    
// }
// console.log(arr)

// //mutating
// var arr = [10,20,30,40]
// arr.push(99)
// console.log(arr)

// splice:- modified original array
// slice: - new array

var arr = [10,20,30,40]
// arr.splice(2,1)
var arr1= arr.slice(0,2)
console.log(arr)
console.log(arr1)

var a = [10,20,30,40]
var b = [11,22,33,44]
var c = a.concat(b)
console.log(c)

var arr = [10,20,30]
var arr2 = [11,22,33]
var arr3 =arr2.concat(arr)
console.log(arr3)

var arr = [10,20,30,40]
console.log(arr.includes(10));
console.log(arr.indexOf(30));

var str = "Adarsh singh"
var arr = str.split('')
console.log(arr);

//join
// var arr = ['Adarsh', 'bijoy', 'manjit']
// var str = arr.join('-')
// console.log(str);

// var str = 'Shreyians Coding School'
// var arr = str.split(' ')
// console.log(arr);
// var brr = arr[1].split('')
// brr.reverse()
// console.log(brr)
// var str3 = brr.join('')
// var str2 = arr.join(' ')
// // console.log(str2)

// the refernce behaviour of array:-
// var a = 10
// var b = a //10
// b++ //11
//console.log(b) //11
// console.log(a) //10

// var arr = [10,20,30]
// var arr2 = arr
// arr2.push(99)
// console.log(arr) //[10,20,30,99]
// console.log(arr2) //[10,20,30,99]

// var arr = [10,20,30]
// var arr2 = [arr[0], arr[1], arr[2]]
// arr.push(99)
// console.log(arr2)
// console.log(arr)

// var arr = [10,20,30,40]
// var arr2 = [...arr] //spread opertaor
// arr2.push(99)
// console.log(arr)
// console.log(arr2)
