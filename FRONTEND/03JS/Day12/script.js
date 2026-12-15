//Promise
//-pending
//-success //fullfilled
//-failure //rejected

// var a = fetch('https://jsonplaceholder.typicode.com/todos/1')
// console.log(a);

// function orderFood(){
//     console.log('Food Aa gya');
// }
// //async operation
// orderFood()

// async function dataLao(){
//     let response = await fetch('https://jsonplaceholder.typicode.com/todos/1')
   
//     let data = await response
//     console.log(data)
// }
// dataLao()

// let p1 = new Promise(function(resolve,reject){
//     console.log('promise pending hai...');
//     let result = true
//     setTimeout(function(){
//        if(result){
//         console.log('Value true');
//         resolve()
//        } else {
//         console.log('Value False');
//         reject()
//        }
//     },3000)
// })
// p1.then(function(){
//     console.log('Promise is fullfilled');
// })
// .catch(function(){
//     console.log('promise is rejected');
// })
// .finally(function(){
//     console.log('Promise END')
// })

// order food from zomato
//order done -> order confirmed (your food is preparing)
//mai wait karunga order ke prepare hoke mujh tak aane ka
//1.order aa gya : - make a payment
//2.order nahi aaya:- complain karo

// function orderFood(){
//     let myOrder = new Promise(function(resolve,reject){
//         console.log('Your Order is Coming...')
//         let orderStatus = true
//         setTimeout(function(){
//             if(orderStatus){
//                 // console.log('Condition true hai');
//                 console.log('Delivery wale bhaiya aa gye hain');
//                 resolve()
//             } else {
//                 // console.log('Condition false hai');
//                  console.log('Order Failed');
//                 reject()
//             }
//         },3000)
//     })
//     myOrder.then(function(){
//         console.log('Now Make a Payment');
//         let paymentStatus = true
//         return new Promise(function(res){
//             setTimeout(function(){
//                 if(paymentStatus){
//                     res()
//                 }
//             },2000)
//         })
        
//     }).then(function(){
//         console.log('Nacho Nacho....I am eating food')
//     })
//     .catch(function(){
//         console.log("Complain Karo");
//     })
// }
// orderFood()

// let response = fetch('https://fakestoreapi.com/products')
// response.then(function(data){
//     console.log('Data Aa gya ✅');
//     return data.json()
// })
// .then(function(mydata){
//     console.log(mydata)
// })
// .catch(function(){
//     console.log('Data Nhi aaya ❌');
// })

async function dataLao(){
    try{
    let response = await fetch('https://fakestoreapi.com/products')
    let data = await response.json()
    data.forEach(function(elem){
        console.log(elem.title);
    })
}catch(error){
    console.log('URl is Wrong');
}

}
dataLao()

//optional chaining
// var obj = {
//     name: 'Adarsh',
//     age:23
    
// }
// console.log(obj.company?.name);

// //Nullish
// var age = null
// var obj = {
//     name : 'Adarsh',
//     myage: age ?? 21 //age || 23
// }
// console.log(obj);