//Events:- anything jo window pe ho rhi hai
//1.MouseEvent 2.PointerEvent 3.KeyboardEvent 4.InputEvent 5.submit event
//Event propogation ~ Event traversal

// const btn = document.querySelector("button")
// const div = document.querySelector("div")
// const main = document.querySelector("main")
// const body = document.body


// btn.addEventListener('click',(events)=>{
//     console.log("button triggered...")
// },
// {capture: true}
// )
// div.addEventListener('click',(events)=>{
//     console.log("div triggered...")
// },
// {capture: true})
// main.addEventListener('click',(events)=>{
//     console.log("main triggered...")
// },
// {capture: true})
// body.addEventListener('click',(events)=>{
//     console.log("body triggered...")
// },{capture: true})

// steps 

//1.we create a form including 3 fields- name,email,url
//2.selct form in js and add eventlistener on it
//3.we notice form gets refreshed every time when we submitted
//4.we fin soln using e.preventDefault().-for stop reloading
//5.we take values from inputs and
//6.make a u1 of my usercard
//7.then add our form data in our html(users.innerhtml+= ui of card)
//8.now we make an array of users 
//9.we add forEach for rendering
//10.we make a function and wrap our for each code in it
//11/then we call that function in global and when our event hit.
//12 we have a problem of overwriting of old ui and data
//13 now empty my html everytime when we call ui function
//14.we learn inline events
//15.we make a delete function which takes one arguments index
//16.finally we writea logic using splice to delete userdata from array
//17.againnnnnnnn we cal ui function


const inp1 = document.querySelector("#name")
const inp2 = document.querySelector("#email")
const form = document.querySelector("form")
const users = document.querySelector(".users")
const url = document.querySelector("#url")

let usersData = [
  {
    id:1,
    name: "Adarsh Kumar Singh",
    email: "adarsh3110@gmail.com",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    dob: "2004-10-31"
  },
  {
    id:2,
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
    dob: "2002-05-18"
  },
  {
    id:3,
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    image: "https://randomuser.me/api/portraits/women/22.jpg",
    dob: "2003-08-11"
  },
  {
    id:4,
    name: "Aman Gupta",
    email: "aman.gupta@gmail.com",
    image: "https://randomuser.me/api/portraits/men/35.jpg",
    dob: "2001-12-24"
  },
  {
    id:5,
    name: "Sneha Patel",
    email: "sneha.patel@gmail.com",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
    dob: "2004-02-09"
  }
];

const ui = () =>{
    users.innerHTML=""
    usersData.forEach((elem, index)=>{
     users.innerHTML += `<div class="user_card">
            <div class="img_box">
                <img src="${elem.image}" alt="image here">
            </div>  
            <div class="text">
                <h3>Name:- ${elem.name}</h3>
                <p>Email:- ${elem.email}</p>
            </div> 
            <div class="actions">
                <button id="edit">Edit</button>
                <button onclick="deleteCard(${index})" id="del">Delete</button>
            </div>
        </div>`
})
}

ui()

form.addEventListener('submit',(e)=>{
    e.preventDefault()
    let name = inp1.value 
    let email = inp2.value
    let image = url.value

    if(name.trim() === "" && email.trim()==="" && image.trim() === "") return

    usersData.push({
        name,
        email,
        image,
    });

    ui()


    // users.innerHTML += `<div class="user_card">
    //         <div class="img_box">
    //             <img src="${imageUrl}" alt="image here">
    //         </div>  
    //         <div class="text">
    //             <h3>Name:- ${name}</h3>
    //             <p>Email:- ${email}</p>
    //         </div> 
    //     </div>`
    form.reset()
})

let deleteCard = (index) => {
  usersData.splice(index, 1)
  ui()
}
