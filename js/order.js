let API = "http://localhost:4000/orders";

let orderContainer = document.getElementById("orderContainer");

// GET ORDERS
async function getOrders(){

    let res = await fetch(API);
    let data = await res.json();

    display(data);
}

// DISPLAY
function display(data){

    orderContainer.innerHTML = "";

    data.forEach(o => {

        orderContainer.innerHTML += `
        <tr>
            <td>${o.id}</td>
            <td>${o.product}</td>
            <td>${o.brand}</td>
            <td>${o.category}</td>
            <td>${o.quantity}</td>
            <td>${o.status}</td>
            <td>
                <button onclick="cancelOrder(${o.id})">Cancel</button>
            </td>
        </tr>`;
    });
}

// CANCEL ORDER
async function cancelOrder(id){

    await fetch(`${API}/${id}`,{
        method:"DELETE"
    });

    getOrders();
}

// SEARCH
async function searchOrders(){

    let value = document.getElementById("search").value.toLowerCase();

    let res = await fetch(API);
    let data = await res.json();

    let filtered = data.filter(o =>
        (o.product || "").toLowerCase().includes(value) ||
        (o.brand || "").toLowerCase().includes(value) ||
        (o.category || "").toLowerCase().includes(value)
    );

    display(filtered);
}

getOrders();