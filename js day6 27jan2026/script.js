let user={
    name:"Vidhi",
    address:"pnp",
    age:18,
    favcolor:["black","blue","white"],
    demo:function(){
        return "hello";
    }
}
console.log(user.name); // Vidhi
console.log(user.address);
console.log(user.age,user.favcolor);
console.log(user.favcolor[2])
console.log("My name is "+user.name+" and I live in "+user.address+". My age is "+user.age+". My favourite colors are "+user.favcolor);

//string literals   
console.log(`My name is ${user.name}. My favourite colors are ${user.favcolor[1]}`);
// isko use krke hum string me variable ko directly use kr skte h without concatenation. 
// beech mei kuch bhi add kr skte h like normal string , without using + operator. 
// ye backtick `` me likhna hota h.

// object method
console.log(user.demo()); // hello

// Object.keys() method
// ye method object ke sare keys ko ek array ki form me de deta h. 
console.log(Object.keys(user)); // [ 'name', 'address', 'age', 'favcolor', 'demo' ] 
console.log(Object.values(user)); // [ 'Vidhi', 'pnp', 18, [ 'black', 'blue', 'white' ], [Function: demo] ]
console.log(Object.entries(user));
// [
//   [ 'name', 'Vidhi' ],
//   [ 'address', 'pnp' ],
//   [ 'age', 18 ],
//   [ 'favcolor', [ 'black', 'blue', 'white' ] ],
//   [ 'demo', [Function: demo] ]
// ]


//TASK: Create a 2D array to represent the following tic-tac-toe board state:
// find the winner if any.
//[
//    ["x","o","x"],
//    ["o","x","o"],
//    ["o","o","x"]
//]


const car = {
    brand: "Mahindra",
    model: "Thar",
};

car.color="black"; // adding new key-value pair to object
console.log(car); // { brand: 'Mahindra', model: 'Thar', color: 'black' }


Object.freeze(car); // freezing the object to prevent modifications.
//  iske baad hum is object me koi bhi changes nahi kr skte.
//  woh add nhi hoge nhi delete nhi hoga. 
// existing value ko change nhi kr skte 

car.model="Scorpio"; // this will not change the model as the object is frozen
console.log(car); // { brand: 'Mahindra', model: 'Thar' }

car.color="black"; // adding new key-value pair to object
console.log(car); // { brand: 'Mahindra', model: 'Thar', color: 'black' }


Object.seal(car); // sealing the object to prevent adding or deleting properties.
// iske baad hum is object me naye properties add nahi kr skte aur existing properties delete bhi nahi kr skte.
// lekin existing properties ke values change kr skte h.
car.model="XUV700";
car.color="black";
// this will change the model as the object is sealed
console.log(car); // { brand: 'Mahindra', model: 'XUV700', color: 'black' }

car.year=2022; // this will not add year property as the object is sealed
console.log(car); // { brand: 'Mahindra', model: 'XUV700', color: 'black' }


