/*
 * Part 0 - The Buggy JavaScript
 *function calculateOrderTotal(items, discount){
 *   let total=0;
 *   for(let i=0;i<items.length;i++){
 *      total+=items[i].price*items[i].quantity;
 *   }
 *   return total-discount;
 *}
 * 
 * let order={
 *    customer: "Layla",
 *    item:[{ price: "250 EGP", quantity: 2 },{ price: 100, quantity: 1 }]
 * }
 * console.log(calculateOrderTotal(order.items, "50"))
 * console.log(order.shippingAddress.city);
 * 
 */

// ============================================================
// Part 1 - Add Types
// ============================================================

// function calculateOrderTotal(items:{price:number , quantity:number}[] , discount:number): number {
//     let total : number=0;
//     for(let i=0;i<items.length;i++){
//        total+=items[i].price * items[i].quantity;
//     }
//     return total-discount;
// }

let order:{
    customer:string,
    items:{price:number , quantity:number}[];
}={
    customer: "Layla",
    items:[{ price: 100, quantity: 2 },{ price: 100, quantity: 1 }]
}

//console.log(calculateOrderTotal(order.items,"50"))



// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus= "pending" | "shipped" | "delivered" | "cancelled"

function canCancelOrder(status: OrderStatus): boolean{
    if(status === "pending" || status=== "delivered")return true;
    else return false;
}

console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));

//console.log(canCancelOrder("refunded"));




// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

type WarehouseBin=[aisle:number , shelf:number];

let address:WarehouseBin=[4,12];
console.log(address);

//let address1:WarehouseBin=[12,"A"]





// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //
interface Product{
    id: string,
    name: string,
    price: number,
    costPrice: number
}

interface OrderItem{
    product: Product,
    quantity: number
}

interface Order{
    id: string,
    customer: string,
    items: OrderItem[],
    status: OrderStatus,
    shippedAt?: string,
    readonly createdAt: string
}

// b) Create some data //

let product:Product={
    id:"101",
    name:"burger",
    price:100,
    costPrice:80
}

let pendingOrder:Order={
    id:"1",
    customer:"Layla",
    items:[{product:product, quantity:1}],
    status:"pending",
    createdAt: new Date().toISOString()
}


// c) Ship it //
pendingOrder.status="shipped"
pendingOrder.shippedAt=new Date().toISOString()

console.log(pendingOrder)

// pendingOrder.status="refunded"





// d) Test `readonly` //

//pendingOrder.createdAt="2020-01-01"




// e) Update the total function //

function calculateOrderTotal(items: OrderItem[], discount: number = 0): number{
    let total=0;
    for(let i=0;i<items.length;i++){
        total+=items[i].product.price * items[i].quantity
    }
    return total-discount
}


console.log(calculateOrderTotal(pendingOrder.items))


// ============================================================
// Part 5 - Type Narrowing
// ============================================================

function findProductById(id : number | string ){
    if(typeof(id) === "number"){
        id=id.toString()
    }
    if(product.id !== id){
        console.log("Not Found")
    }
    else console.log(product)
}

findProductById("101")
findProductById(101)



// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst<T>(arr:T[]):any{
    if(arr.length === 0)return undefined
    else return arr[0]
}

console.log(getFirst<OrderItem>(pendingOrder.items))
console.log(getFirst<string>(["youssef"]))
console.log(getFirst<number>([]))


interface ApiResponse<T> {
    data: T;
    message: string;
}

let obj1:ApiResponse<Order>={
    data:pendingOrder,
    message:"generic type is order"
}

let obj2:ApiResponse<Product>={
    data:product,
    message:"generic type is pruduct"
}

console.groupCollapsed(obj1)
console.groupCollapsed(obj2)

//obj1.data="ay haga"



// ============================================================
// Part 7 - Utility Types
// ============================================================

type NewProduct=Omit<Product,"id">


let NewProduct1:NewProduct={
    name:"burger",
    price:100,
    costPrice:80
}



type ProductPreview=Pick<Product,"id" | "name">

let ProductPreview1:ProductPreview={
    id:"101",
    name:"burger",
}

type ProductUpdate=Partial<Omit<Product, "id">>

let ProductUpdate1:ProductUpdate={
    name:"Meat",
    price:120,
    costPrice:100
}

type PublicProduct=Omit<Product, "costPrice">

let PublicProduct1:PublicProduct={
    id:"101",
    name:"burger",
    price:100,
    //costPrice:80
}

console.log(NewProduct1)
console.log(ProductPreview1)
console.log(ProductUpdate1)
console.log(PublicProduct1)


let cnt=1
function createProduct(input : NewProduct): Product{
    let ret : Product={
        id:cnt.toString(),
        name:input.name,
        price:input.price,
        costPrice:input.costPrice
    }
    cnt++
    return ret
}

function updateProduct(product: Product, changes: ProductUpdate): Product{
    return {...product, ...changes }
}

console.log(product)
console.log(updateProduct(product,ProductUpdate1))

function toPublicProduct(product: Product): PublicProduct{
    return product
}

//console.log(toPublicProduct(product).costPrice)