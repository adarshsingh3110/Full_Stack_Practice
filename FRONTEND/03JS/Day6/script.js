// var arr = [10,'hey',30,false]
// for(let a = 0; a<arr.length; a++){
//     console.log(arr[a]);
// }
//forEach-iteration
//forEach return nhi krta hai
var arr = [10,20,30,40,50]
arr.forEach(function(elem){
    console.log(elem);
})
var arr=['adarsh','bittu','chotu','dabu']
arr.forEach(function(elem, indx){
    console.log(elem,indx)
})

var arr = [10,20,30,40]
var sum = 0
arr.forEach(function(elem){
    sum += elem
   
})
console.log(sum);

//MAP:-transform, length same rahegi, har element add hoga
var arr = [10,20,30,40]
console.log(arr);
var arr2 = arr.map(function(elem){
    // return elem *2 //[20,40,60,80]
    return elem * elem  //[100,400,900,1600]
})
console.log(arr2)

var arr =[10,20,30,40]
function double(x){
    return x*2
}
function triple(x){
    return x*3
}
var arr1 = arr.map(double)
var arr2 = arr.map(triple)
console.log(arr1)
console.log(arr2)

var arr = [11,22,33,44,55]
var arr2 = arr.map(function(elem,idx){
    return elem*idx
})
console.log(arr2)

// var users = ['Adarsh', 'Manjit', 'Harsh', 'Anup']
// var newUsers = users.map(function(elem){
//     // return elem + ' Singh'
//     // return elem.length
//     // return elem.substring(1,4)
// })
// console.log(newUsers)

// var arr = [11,22,33,44,55]
// var arr2 = arr.map(function(elem){
//     if(elem %2 == 0){
//         return elem
//     } else {
//         return elem+1
//     }
// })
// console.log(arr2)

//filter:- filteration, select krta hai,length change ho skti hai,sirf matching elements add hogi
// var arr = [5,-9,2,-4,33,8]
// var arr2 = arr.filter(function(elem){
//     return elem > 0
// })
// console.log(arr2)

// var marks = [56,22,90,51,88,93,15]
// var finalMarks = marks.filter((elem)=>{
//     return elem>33
// })
// console.log(finalMarks)

// var arr = ['Adarsh','Basundi','Chintu','Dev']
// //iteration - forEach
// arr.forEach(function(elem){
//     console.log(elem)
// })
// //transformation
// var elem = arr.map(function(elem){
//     // return "Welcome " +elem
//     return elem.toUpperCase()
// })
// console.log(elem)

// var out = arr.filter(function(elem){
//     return elem.includes('a')
// })
// console.log(out)

// var arr = [56,78,44,35,89]
// var arr2 = arr.filter(function(elem){
//     // console.log(elem)
//     return elem>50
// })
// console.log(arr2)

// var arr =['aman','ajay','anju','rohit','kiran','akash']
// var arr1 = arr.filter(function(elem){
//     return elem.startsWith('a')
// })
// console.log(arr1)

//REDUCE:- 
var arr = [1600,400,500,800]
var sum = arr.reduce(function(acc,val){
    return acc+val;
})
console.log(sum)

var arr = [1600,400,5000,800]
var max = arr.reduce(function(acc,val){
    if(val>acc){
        return val
    }
    return acc
},0)
console.log(max)

var arr = ['apple','banana','apple','mango','banana','apple']
var arr1 = arr.reduce((acc,val)=>{
    acc[val] = (acc[val] || 0) +1;
    return acc
},{})
console.log(arr1)

// var arr = [10,20,30,40]
// //step1 = 0 + 10
// //step2 = 10 + 20
// //step3 = 30 + 30
// //step4 = 60 + 40
// //final = 100
// var arr1 = arr.reduce(function(acc,val){
//     return acc+val
// },0)
// console.log(arr1);

//acc- previous result
// var arr = [32,98,67,350,20,12]
// var ans = arr.reduce(function(acc,val){
//         if(val > acc){
//             return val;
//         }
//         return acc
// },0)
// console.log(ans);

//find
// var arr = ['adarsh','manjit','anup','harsh']
// var ans = arr.find(function(elem){
//     return elem == 'adarsh'
// })
// var arr = [11,20,33,50,44,88]
// var ans = arr.findIndex(a=>a%10==0)
// var ans = arr.find(a=>a%10==0)
// console.log(ans)
//  var arr = ['adarsh','manjit','anup','harsh']
//  var ans = arr.find(a=>a.includes('a'))
//  console.log(ans)

var arr = [10,20,30,40]
// var a = arr[0]
// var b = arr[1]
// var c = arr[2]

var[a,b,...c] = arr
console.log(c)

