let API = "http://localhost:4000/products";

async function addProduct(){

    let product = {
        name: name.value,
        brand: brand.value,
        category: category.value,
        image: image.value,
        price: price.value,
        stock: stock.value
    };

    await fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(product)
    });

    window.location.href = "product.html";
}