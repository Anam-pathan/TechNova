let API = "http://localhost:4000/orders";

async function placeOrder(){

    let order = {
        product: product.value,
        brand: brand.value,
        category: category.value,
        quantity: quantity.value,
        status: "Pending"
    };

    await fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(order)
    });

    window.location.href = "order.html";
}