MyArr = [ 0, 1, 2, 3, 4, 5 ];

MyArr.push(7)     //1. Adding a value/other.

// ----------------------------------------------------XX-----------------------------------------------------------

MyArr.pop()       //2. Removing a value/other from back.

// ----------------------------------------------------XX-----------------------------------------------------------

MyArr.unshift(9)  //3. Adding a  value/other in starting. 

// ----------------------------------------------------XX-----------------------------------------------------------

MyArr.shift()     //4. Removing a value/other from starting.

// ----------------------------------------------------XX-----------------------------------------------------------

// console.log(MyArr.includes(2)); //5. Showing there is value is present or not in Array.

// ----------------------------------------------------XX-----------------------------------------------------------

// console.log(MyArr.indexOf(8)); //6. Showing there is value is present in which index, if tere is no value than showing -1.
// ----------------------------------------------------XX-----------------------------------------------------------

// console.log(MyArr.join());    //7. It convert into a string and combaind also 0,1,2,3,4,5.

// ----------------------------------------------------XX-----------------------------------------------------------

const myn1 = MyArr.slice(1,3)  //8. Output: [1,2] and 3rd value is not showing from Array.
// Slice can not change a value from Array [console.log(MyArr); //[ 0, 1, 2, 3, 4, 5 ]].

// ----------------------------------------------------XX-----------------------------------------------------------

const myn2 = MyArr.splice(1,3) //9. Output: [1,2,3] from Array.
// splice can change a orignal value from Array [console.log(MyArr);  //[ 0, 4, 5 ]].

// ----------------------------------------------------XX-----------------------------------------------------------

const mc_hero = [ "Ironman", "Thor", "Spiderman" ]
const dc_hero = [ "Superman", "Flash", "Batman" ]
const Heros = mc_hero.concat(dc_hero) //[ 'Ironman', 'Thor', 'Spiderman', 'Superman', 'Flash', 'Batman' ] 
// Concat can join a variables.


const All_new = [...mc_hero, ...dc_hero] //[ 'Ironman', 'Thor', 'Spiderman', 'Superman', 'Flash', 'Batman' ]
// This is a Spread same work like a Concat  note:(mostly use Spread instead of Concat.)

// ----------------------------------------------------XX-----------------------------------------------------------



console.log(All_new);

