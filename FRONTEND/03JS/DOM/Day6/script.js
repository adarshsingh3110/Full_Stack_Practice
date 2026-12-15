//localStorage hamesah string save kr pata hai
//key and value me store
//localStorage.setItem("key","Data")
// value localStorage.getItem("key")
//[] - convert-string
//json.stringfy()-string - data ko string me convert karega
//json.parse()- actual data convert karega- usi string form ke data ko actual phle jaisa bna dega
//localstorage is a permanent storage of browser

// localStorage.setItem("name", "Adarsh Singh")
let lsd = localStorage.getItem("name")
console.log(lsd)

//json has capibilities to transform any data into string and after it coverts back to actual one
//for conversion- JSON.Stringfy(data)
//for parsing-JSONparse(data)

let data = [
    {
        name: 'Adarsh',
        age:23,
        address: "Vadodara",
        pincode:65428

    },
     {
        name: 'Manjeet',
        age:20,
        address: "patna",
        pincode:654281

    },
     {
        name: 'Anup',
        age:24,
        address: "saran",
        pincode:841411

    },
     {
        name: 'Harsh',
        age:25,
        address: "Banaras",
        pincode:864628

    }
]

let newData = ["polo"];

localStorage.setItem("fam-people", JSON.stringify(data));

// const lsd = localStorage.getItem("fam-people")

let value = JSON.parse(lsd);

console.log(value);

localStorage.removeItem("fam-people")