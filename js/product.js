let API = "http://localhost:4000/products";

let container = document.getElementById("container");

let currentPage = 1;
let limit = 4;
let allData = [];

// GET PRODUCTS
async function getProducts(){

    let res = await fetch(API);
    let data = await res.json();

    allData = data;

    applyFilters();
}

// FILTER + SORT + SEARCH
function applyFilters(){

    let search = document.getElementById("search").value.toLowerCase();
    let category = document.getElementById("filterCategory").value;
    let sort = document.getElementById("sortPrice").value;

    let data = [...allData];

    // SEARCH
    data = data.filter(p =>
        (p.name || "").toLowerCase().includes(search) ||
        (p.brand || "").toLowerCase().includes(search)
    );

    // FILTER
    if(category){
        data = data.filter(p => p.category === category);
    }

    // SORT
    if(sort === "low"){
        data.sort((a,b)=>a.price-b.price);
    }
    else if(sort === "high"){
        data.sort((a,b)=>b.price-a.price);
    }

    // PAGINATION
    let start = (currentPage - 1) * limit;
    let end = start + limit;

    let paginated = data.slice(start, end);

    document.getElementById("pageNumber").innerText = currentPage;

    display(paginated, data.length);
}

// DISPLAY
function display(data, total){

    container.innerHTML = "";

    data.forEach(p => {

        container.innerHTML += `
        <div class="card">

            <img src="${p.image}">
            <h3>${p.name}</h3>

            <p>Brand: ${p.brand}</p>
            <p>Category: ${p.category}</p>
            <p>Stock: ${p.stock}</p>

            <h3>₹${p.price}</h3>

            

        </div>`;
    });
}

// DELETE
async function deleteProduct(id){

    await fetch(`${API}/${id}`,{
        method:"DELETE"
    });

    getProducts();
}

// UPDATE
async function updateProduct(id){

    let newName = prompt("Enter new name");

    if(!newName) return;

    await fetch(`${API}/${id}`,{
        method:"PATCH",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({name:newName})
    });

    getProducts();
}

// PAGINATION
function nextPage(){
    currentPage++;
    applyFilters();
}

function prevPage(){
    if(currentPage > 1){
        currentPage--;
        applyFilters();
    }
}

// EVENTS
document.addEventListener("input", applyFilters);
document.addEventListener("change", applyFilters);

getProducts();