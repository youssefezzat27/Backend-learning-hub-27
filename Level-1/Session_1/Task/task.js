/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

const console = require("node:console")

// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName="Ahmed"
const pizzaFlavor="pepperoni"



// ==========================================
// 2️⃣ Data Types
// ==========================================
hungerLevel = 10
isPizzaHot = true
deliveryAddress = "El obour city"

console.log(typeof hungerLevel)
console.log(typeof isPizzaHot)
console.log(typeof deliveryAdress)



// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let pizzaCostStr="85"

let pizzaCost=Number(pizzaCostStr)
let tip=15
console.log(pizzaCost+tip+Number(true))



// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let totalBill=pizzaCost+tip
let minutesWaiting=45+15
if(minutesWaiting % 2 == true){
    console.log("even");
}
else {
    console.log("odd");
}



// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
let firstSum=2 + 3 * 4 - 1
//13
let secondSum=(2 + 3) * (4 - 1)
//15

console.log(`${firstSum} ${secondSum}`)



// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
if(isPizzaHot==true && hungerLevel>7){
    console.log("OPEN THE DOOR AND SPRINT")
}
else if(hungerLevel >= 5 && hungerLevel <= 7){
    console.log("Walk, you have dignity")
}
else {
    console.log("Order sushi next time");
}



// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
//Expression : produce a value (true or false)
let veryHungry=hungerLevel > 5

//Statment : perform an action (run the block if condition is true)
if(hungerLevel > 5){  }



// ==========================================
// 8️⃣ Strings
// ==========================================
console.log(pizzaFlavor.toUpperCase())
console.log(pizzaFlavor.length)
console.log(pizzaFlavor.includes("pepper"))



// ==========================================
// 9️⃣ Template Literals
// ==========================================
console.log(`${studentName} ordered a ${pizzaFlavor} pizza for ${totalBill} and waiting for ${minutesWaiting} min`)



// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================
let toppings = ["tomato","fries","soda"]

order = {
    customer : "Ahmed",
    flavor : pizzaFlavor,
    isDelivered : false
}



// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================
function calculateTotal(price, tip){
    return price + tip
}

let calculateTotalWithArrow = (price, tip)=>{
    return price + tip
}

if(calculateTotal(45,15) == calculateTotalWithArrow(45,15)){
    console.log("give the same result")
}



// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
let stops = ["Ahmed", "Sara", "Mona", "Tarek"]

for(let i=0 ; i < stops.length ; i++){
    console.log(`Delivering to ${stops[i]}...`)
    if(stops[i].endsWith("Ahmed")){
        break
    }
}



// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================

//
/** */



// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
