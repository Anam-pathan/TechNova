let PRODUCT_API = "http://localhost:4000/products";

let ORDER_API = "http://localhost:4000/orders";




// ================= GET DASHBOARD DATA =================

async function getDashboardData(){

    try{

        let productRes = await fetch(PRODUCT_API);

        let products = await productRes.json();




        let orderRes = await fetch(ORDER_API);

        let orders = await orderRes.json();




        // ================= TOTAL PRODUCTS =================

        document.getElementById("totalProducts")
        .innerText = products.length;




        // ================= TOTAL ORDERS =================

        document.getElementById("totalOrders")
        .innerText = orders.length;




        // ================= TOTAL STOCK =================

        let totalStock = 0;

        products.forEach(function(product){

            totalStock += Number(product.stock || 0);

        });



        document.getElementById("totalStock")
        .innerText = totalStock;





        // ================= TOTAL VALUE =================

        let totalValue = 0;

        products.forEach(function(product){

            totalValue += 
            Number(product.price || 0)
            *
            Number(product.stock || 0);

        });



        document.getElementById("totalValue")
        .innerText = `₹${totalValue}`;





        // ================= DISPLAY PRODUCTS =================

        displayProducts(products);




        // ================= DISPLAY ORDERS =================

        displayOrders(orders);

    }

    catch(error){

        console.log(error);

    }

}








// ================= DISPLAY PRODUCTS =================

function displayProducts(products){

    let productData = document.getElementById("productData");

    let finalData = "";



    products.slice(0,5).forEach(function(product){

        finalData += `

        <tr>

            <td>${product.id}</td>

            <td>${product.name}</td>

            <td>${product.brand}</td>

            <td>${product.category}</td>

            <td>${product.stock}</td>

            <td>₹${product.price}</td>

        </tr>

        `;

    });



    productData.innerHTML = finalData;

}









// ================= DISPLAY ORDERS =================

function displayOrders(orders){

    let orderData = document.getElementById("orderData");

    let finalData = "";



    orders.slice(0,5).forEach(function(order){

        let statusClass = "";



        if(order.status === "Pending"){

            statusClass = "pending";

        }

        else if(order.status === "Shipped"){

            statusClass = "shipped";

        }

        else{

            statusClass = "delivered";

        }



        finalData += `

        <tr>

            <td>${order.id}</td>

            <td>${order.customer}</td>

            <td>${order.product}</td>

            <td>${order.quantity}</td>

            <td>

                <span class="${statusClass}">
                    ${order.status}
                </span>

            </td>

        </tr>

        `;

    });



    orderData.innerHTML = finalData;

}






getDashboardData();