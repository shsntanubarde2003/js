// let ID = {
//     names : "shantanu Barde",
//     age : 21,
//     gender : "male",
// }

// Nesting

// const Id = {
//     names:"shantanu barde",
//     Add:{
//         city:"Indore",
//         pin:452009,
//         loctions:{
//             lat: 23.2,
//             lag: 77.3,
//         }
//     }
// }
// let{city, pic}=Id.Add;
// let {lag, lat}=Id.Add.loctions;

let obj = {
    names : "Shantanu barde",
    age : 21,
    email : "shantanubarde7@gmail.com",
}

for (let key in obj){
    console.log(key,":", obj[key]);
    
}