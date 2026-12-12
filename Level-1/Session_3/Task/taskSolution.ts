/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

//import { promiseHooks } from "node:v8"

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version
function cookRice(){
   console.log("Rice starting...")
   let sum:number=0
   for(let i=1;i<=1000000000;i++)sum+=i
   console.log("Rice done!")
}



// Non-blocking version

function cookRiceAsync(){
   console.log("Rice starting...")
   let sum:number=0
   let id = setTimeout(() => {
      sum=1000000
   }, 3000);
   console.log("Rice done!")
}


cookRice()
console.log("Am Farouk yells at the next customer")

cookRiceAsync()
console.log("Am Farouk yells at the next customer")


// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------

function orderRice(callback:(message:string)=>void){
   console.log("Calling the rice supplier...")
   
   setTimeout(() => {
      callback("Rice delivered!")
   }, 1000);
}

orderRice((message:string)=>{
   console.log(message);
})

console.log("Am Farouk keeps serving customers while waiting");





// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------

let koshariOrder=new Promise<string>((resolve,reject)=>{
   setTimeout(()=>{
      resolve("Order ready!");
   }, 2000);
})

koshariOrder.then((message : string)=>{
   console.log(message);
}).catch(()=>{})


let sauceOrder=new Promise<string>((resolve,reject)=>{
   reject("We're out of da2a!");
})

sauceOrder.then(()=>{}).catch((message:string)=>{
   console.log(message)
})




// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------

function getRice():Promise<string>{
   return new Promise((resolve)=>{
      setTimeout(()=>{
         resolve("Rice ready")
      } , 1000)
   })
}

function getChickpeas(rice:string):Promise<string>{
   return new Promise((resolve)=>{
      setTimeout(()=>{
         resolve("Chickpeas ready, rice was: " + rice)
      } , 1000)
   })
}

function getSauce(chickpeas:string):Promise<string>{
   return new Promise((resolve)=>{
      setTimeout(()=>{
         resolve(`Sauce added, previous: ${chickpeas}`)
      } , 1000)
   })
}

getRice().then((message:string)=>{
   return getChickpeas(message)
}).then((message:string)=>{
   return getSauce(message)
}).then((message)=>{
   console.log(message);
}).catch(()=>{
   console.log("Error")
})


// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------

async function makeKoshari(){
   try{
      let rice=await getRice();
      let chickpeas=await getChickpeas(rice)
      let sauce=await getSauce(chickpeas)
      console.log(sauce)
   }
   catch{
      console.log("Error");
   }
}

makeKoshari()