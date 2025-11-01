let product , quantity , customer , price , discount , total , message ;

product=prompt("Enter product (laptop / phone / tablet)")
quantity = prompt("enter quantity")
customer = prompt("enter type (regular / vip / employee)")


switch(product){
    case "laptop":
        price=15000
        break
    case "phone":
        price=8000
        break
    case "tablet":
        price=5000
        break
    default:
        console.log("Invaild product")
}

if(customer=="regular"){
    discount=0
} else if(customer=="vip"){
    discount=.1
}else if(customer=="employee"){
    discount=.2
} else console.log("Invaild customer type")


if(quantity>=3){
    message= "You got free accessory"
}else{
    message="Best wishes"
}

total=(price*quantity)*(1-discount)

console.log(`
    product : ${product}
    Quantity : ${quantity}
    customer type : ${customer}
    total : ${total} 
    Message : ${message}
    `)

