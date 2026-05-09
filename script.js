/* =========================================================
AI SMART INVENTORY MANAGEMENT SYSTEM
FULL FUTURISTIC JAVASCRIPT
========================================================= */

/* =========================
LOCAL STORAGE
========================= */

let products =
JSON.parse(
    localStorage.getItem(
        "inventoryProducts"
    )
) || [];

let sales =
JSON.parse(
    localStorage.getItem(
        "inventorySales"
    )
) || [];

/* =========================
CHART VARIABLES
========================= */

let pieChart;
let profitChart;

/* =========================
SAVE DATA
========================= */

function saveData(){

    localStorage.setItem(
        "inventoryProducts",
        JSON.stringify(products)
    );

    localStorage.setItem(
        "inventorySales",
        JSON.stringify(sales)
    );

}

/* =========================
PRODUCT STATUS
========================= */

function getProductStatus(expDate){

    const today =
    new Date();

    const expiry =
    new Date(expDate);

    const diff =
    Math.ceil(
        (expiry - today) /
        (1000 * 60 * 60 * 24)
    );

    if(diff < 0){

        return "Expired";

    }

    else if(diff <= 4){

        return "Expiring";

    }

    else{

        return "Safe";

    }

}

/* =========================
ADD PRODUCT
========================= */

function addProduct(product){

    product.id = Date.now();

    product.quantity =
    Number(product.quantity || 0);

    product.price =
    Number(product.price || 0);

    product.cost =
    Number(product.cost || 0);

    product.reminderDays =
    Number(product.reminderDays || 3);

    products.push(product);

    saveData();

    renderProducts();

    updateAnalytics();

    checkExpiryAlerts();

    showNotification(
        "Product Added Successfully"
    );

}

/* =========================
DELETE PRODUCT
========================= */

function deleteProduct(id){

    products =
    products.filter(product =>

        product.id !== id

    );

    saveData();

    renderProducts();

    updateAnalytics();

    showNotification(
        "Product Deleted"
    );

}

/* =========================
EDIT PRODUCT
========================= */

function editProduct(id){

    const product =
    products.find(p =>

        p.id === id

    );

    if(!product) return;

    const newName =
    prompt(
        "Edit Product Name",
        product.name
    );

    const newQuantity =
    prompt(
        "Edit Quantity",
        product.quantity
    );

    if(
        newName !== null &&
        newName.trim() !== ""
    ){

        product.name = newName;

    }

    if(
        newQuantity !== null &&
        newQuantity !== ""
    ){

        product.quantity =
        Number(newQuantity);

    }

    saveData();

    renderProducts();

    updateAnalytics();

    showNotification(
        "Product Updated"
    );

}

/* =========================
SELL PRODUCT
========================= */

function sellProduct(id){

    const product =
    products.find(p =>

        p.id === id

    );

    if(!product) return;

    const qty =
    Number(
        prompt(
            "Enter quantity to sell"
        )
    );

    if(!qty || qty <= 0){

        alert(
            "Enter valid quantity"
        );

        return;

    }

    if(qty > product.quantity){

        alert(
            "Not enough stock available"
        );

        return;

    }

    product.quantity -= qty;

    sales.push({

        productId:
        product.id,

        productName:
        product.name,

        quantity:
        qty,

        revenue:
        qty * product.price,

        cost:
        qty * product.cost,

        profit:
        (qty * product.price) -
        (qty * product.cost)

    });

    saveData();

    renderProducts();

    updateAnalytics();

    showNotification(
        `${qty} ${product.name} sold`
    );

}

/* =========================
RENDER PRODUCTS
========================= */

function renderProducts(){

    const productList =
    document.getElementById(
        "productList"
    );

    productList.innerHTML = "";

    if(products.length === 0){

        productList.innerHTML = `

        <div class="empty-box">

            <i class="fa-solid fa-box-open"></i>

            <h2>No Products Added</h2>

        </div>

        `;

        return;

    }

    products.forEach(product => {

        const status =
        getProductStatus(
            product.expDate
        );

        let badgeColor = "";

        if(status === "Safe"){

            badgeColor =
            "#00ff9d";

        }

        else if(
            status === "Expiring"
        ){

            badgeColor =
            "#ffcc00";

        }

        else{

            badgeColor =
            "#ff4d6d";

        }

        const card =
        document.createElement("div");

        card.className =
        "product-card";

        card.innerHTML = `

        <div class="product-top">

            <h3>

                ${product.name}

            </h3>

            <span
            class="status-badge"
            style="background:${badgeColor};">

                ${status}

            </span>

        </div>

        <div class="product-details">

            <p>

                <strong>MFG Date:</strong>

                ${product.mfgDate}

            </p>

            <p>

                <strong>Expiry Date:</strong>

                ${product.expDate}

            </p>

            <p>

                <strong>Quantity:</strong>

                ${product.quantity}

            </p>

            <p>

                <strong>Storage:</strong>

                ${product.location}

            </p>

            <p>

                <strong>Reminder:</strong>

                ${product.reminderDays}
                Days Before

            </p>

            <p>

                <strong>Sell Price:</strong>

                ₹${product.price}

            </p>

            <p>

                <strong>Cost Price:</strong>

                ₹${product.cost}

            </p>

        </div>

        <div class="product-buttons">

            <button
            class="sell-btn"
            onclick="sellProduct(${product.id})">

                <i class="fa-solid fa-cart-shopping"></i>

                Sell

            </button>

            <button
            class="edit-btn"
            onclick="editProduct(${product.id})">

                <i class="fa-solid fa-pen"></i>

                Edit

            </button>

            <button
            class="delete-btn"
            onclick="deleteProduct(${product.id})">

                <i class="fa-solid fa-trash"></i>

                Delete

            </button>

        </div>

        `;

        productList.appendChild(card);

    });

    apply3DTilt();

}

/* =========================
SEARCH PRODUCTS
========================= */

function searchProducts(){

    const searchInput =
    document.getElementById(
        "searchInput"
    );

    searchInput.addEventListener(
        "keyup",

        function(){

            const value =
            searchInput.value
            .toLowerCase();

            const cards =
            document.querySelectorAll(
                ".product-card"
            );

            cards.forEach(card => {

                const text =
                card.innerText
                .toLowerCase();

                if(
                    text.includes(value)
                ){

                    card.style.display =
                    "block";

                }

                else{

                    card.style.display =
                    "none";

                }

            });

        }

    );

}

/* =========================
FILTER PRODUCTS
========================= */

function filterProducts(){

    const buttons =
    document.querySelectorAll(
        ".filter-btn"
    );

    buttons.forEach(button => {

        button.addEventListener(
            "click",

            function(){

                buttons.forEach(btn => {

                    btn.classList.remove(
                        "active"
                    );

                });

                this.classList.add(
                    "active"
                );

                const filter =
                this.innerText;

                const cards =
                document.querySelectorAll(
                    ".product-card"
                );

                cards.forEach(card => {

                    if(
                        filter === "All"
                    ){

                        card.style.display =
                        "block";

                    }

                    else if(
                        card.innerText.includes(filter)
                    ){

                        card.style.display =
                        "block";

                    }

                    else{

                        card.style.display =
                        "none";

                    }

                });

            }

        );

    });

}

/* =========================
NOTIFICATION
========================= */

function showNotification(message){

    const notification =
    document.createElement("div");

    notification.className =
    "notification";

    notification.innerHTML = `

        <i class="fa-solid fa-bell"></i>

        ${message}

    `;

    document.body.appendChild(
        notification
    );

    setTimeout(() => {

        notification.classList.add(
            "show-notification"
        );

    },100);

    setTimeout(() => {

        notification.classList.remove(
            "show-notification"
        );

        setTimeout(() => {

            notification.remove();

        },500);

    },3500);

}

/* =========================
EXPIRY ALERTS
========================= */

function checkExpiryAlerts(){

    const today =
    new Date();

    products.forEach(product => {

        const expiry =
        new Date(product.expDate);

        const diff =
        Math.ceil(

            (expiry - today) /

            (1000 * 60 * 60 * 24)

        );

        if(

            diff <= product.reminderDays &&
            diff >= 0

        ){

            setTimeout(() => {

                showNotification(

                    `${product.name} expires in ${diff} day(s)`

                );

            },800);

        }

    });

}

/* =========================
ANALYTICS
========================= */

function updateAnalytics(){

    let sold = 0;
    let unsold = 0;
    let expired = 0;

    let revenue = 0;
    let cost = 0;
    let profit = 0;

    sales.forEach(item => {

        sold += item.quantity;

        revenue += item.revenue;

        cost += item.cost;

        profit += item.profit;

    });

    products.forEach(product => {

        if(

            getProductStatus(
                product.expDate
            ) === "Expired"

        ){

            expired += product.quantity;

        }

        else{

            unsold += product.quantity;

        }

    });

    document.getElementById(
        "soldCount"
    ).innerText = sold;

    document.getElementById(
        "unsoldCount"
    ).innerText = unsold;

    document.getElementById(
        "expiredCount"
    ).innerText = expired;

    document.getElementById(
        "profitCount"
    ).innerText =
    `₹${profit}`;

    renderPieChart(
        sold,
        unsold,
        expired
    );

    renderProfitChart(
        revenue,
        cost,
        profit
    );

}

/* =========================
PIE CHART
========================= */

function renderPieChart(

    sold,
    unsold,
    expired

){

    const ctx =
    document.getElementById(
        "pieChart"
    );

    if(pieChart){

        pieChart.destroy();

    }

    pieChart =
    new Chart(ctx,{

        type:"doughnut",

        data:{

            labels:[
                "Sold",
                "Unsold",
                "Expired"
            ],

            datasets:[{

                data:[
                    sold,
                    unsold,
                    expired
                ],

                backgroundColor:[
                    "#00d9ff",
                    "#00ff9d",
                    "#ff4d6d"
                ],

                hoverOffset:25,
                borderWidth:0

            }]

        },

        options:{

            responsive:true,

            animation:{
                duration:2000
            },

            plugins:{

                legend:{

                    labels:{
                        color:"white"
                    }

                }

            }

        }

    });

}

/* =========================
BAR CHART
========================= */

function renderProfitChart(

    revenue,
    cost,
    profit

){

    const ctx =
    document.getElementById(
        "profitChart"
    );

    if(profitChart){

        profitChart.destroy();

    }

    profitChart =
    new Chart(ctx,{

        type:"bar",

        data:{

            labels:[
                "Revenue",
                "Cost",
                "Profit"
            ],

            datasets:[{

                label:
                "Business Analytics",

                data:[
                    revenue,
                    cost,
                    profit
                ],

                backgroundColor:[
                    "#00d9ff",
                    "#ffcc00",
                    "#00ff9d"
                ],

                borderRadius:15

            }]

        },

        options:{

            responsive:true,

            animation:{
                duration:2000
            },

            plugins:{

                legend:{

                    labels:{
                        color:"white"
                    }

                }

            },

            scales:{

                y:{

                    ticks:{
                        color:"white"
                    },

                    grid:{
                        color:
                        "rgba(255,255,255,0.08)"
                    }

                },

                x:{

                    ticks:{
                        color:"white"
                    },

                    grid:{
                        display:false
                    }

                }

            }

        }

    });

}

/* =========================
3D CARD EFFECT
========================= */

function apply3DTilt(){

    VanillaTilt.init(

        document.querySelectorAll(
            ".product-card"
        ),

        {

            max:15,

            speed:400,

            glare:true,

            "max-glare":0.4

        }

    );

}

/* =========================
AI ASSISTANT
========================= */

const askAiBtn =
document.getElementById(
    "askAiBtn"
);

askAiBtn.addEventListener(

    "click",

    function(){

        const input =
        document.getElementById(
            "aiInput"
        );

        const question =
        input.value.toLowerCase();

        if(
            question.trim() === ""
        ) return;

        addAiMessage(
            input.value,
            "user"
        );

        let response =
        "I could not understand.";

        /* PROFIT */

        if(
            question.includes("profit")
        ){

            let totalProfit = 0;

            sales.forEach(item => {

                totalProfit +=
                item.profit;

            });

            response =
            `Total profit is ₹${totalProfit}`;

        }

        /* REVENUE */

        else if(
            question.includes("revenue")
        ){

            let revenue = 0;

            sales.forEach(item => {

                revenue +=
                item.revenue;

            });

            response =
            `Total revenue is ₹${revenue}`;

        }

        /* SALES */

        else if(
            question.includes("sales")
        ){

            let totalSales = 0;

            sales.forEach(item => {

                totalSales +=
                item.quantity;

            });

            response =
            `Total sold products are ${totalSales}`;

        }

        /* STOCK */

        else if(
            question.includes("stock")
        ){

            let stock = 0;

            products.forEach(product => {

                stock +=
                product.quantity;

            });

            response =
            `Total stock available is ${stock}`;

        }

        /* EXPIRED */

        else if(
            question.includes("expired")
        ){

            const expired =
            products.filter(product =>

                getProductStatus(
                    product.expDate
                ) === "Expired"

            );

            response =
            `There are ${expired.length} expired products`;

        }

        /* EXPIRING */

        else if(
            question.includes("expiring")
        ){

            const expiring =
            products.filter(product =>

                getProductStatus(
                    product.expDate
                ) === "Expiring"

            );

            response =
            `There are ${expiring.length} products expiring soon`;

        }

        /* UNSOLD */

        else if(
            question.includes("unsold")
        ){

            let unsold = 0;

            products.forEach(product => {

                unsold +=
                product.quantity;

            });

            response =
            `There are ${unsold} unsold items available`;

        }

        /* HIGHEST SALES */

        else if(
            question.includes("highest")
        ){

            if(sales.length === 0){

                response =
                "No sales data available";

            }

            else{

                const map = {};

                sales.forEach(item => {

                    if(
                        !map[item.productName]
                    ){

                        map[item.productName] = 0;

                    }

                    map[item.productName] +=
                    item.quantity;

                });

                let highest = "";
                let max = 0;

                for(let item in map){

                    if(map[item] > max){

                        max = map[item];

                        highest = item;

                    }

                }

                response =
                `${highest} has highest sales with ${max} items sold`;

            }

        }

        setTimeout(() => {

            addAiMessage(
                response,
                "bot"
            );

        },700);

        input.value = "";

    }

);

/* =========================
ADD AI MESSAGE
========================= */

function addAiMessage(

    text,
    sender

){

    const chatBox =
    document.getElementById(
        "aiChatBox"
    );

    const message =
    document.createElement("div");

    message.className =
    `ai-message ${sender}`;

    message.innerHTML = text;

    chatBox.appendChild(
        message
    );

    chatBox.scrollTop =
    chatBox.scrollHeight;

}

/* =========================
COUNTER ANIMATION
========================= */

function animateCounters(){

    const counters =
    document.querySelectorAll(
        ".analytics-card h3"
    );

    counters.forEach(counter => {

        counter.style.transform =
        "scale(1.1)";

        setTimeout(() => {

            counter.style.transform =
            "scale(1)";

        },400);

    });

}

/* =========================
MOUSE GLOW EFFECT
========================= */

document.addEventListener(

    "mousemove",

    e => {

        let glow =
        document.querySelector(
            ".mouse-glow"
        );

        if(!glow){

            glow =
            document.createElement(
                "div"
            );

            glow.classList.add(
                "mouse-glow"
            );

            document.body.appendChild(
                glow
            );

        }

        glow.style.left =
        e.clientX + "px";

        glow.style.top =
        e.clientY + "px";

    }

);

/* =========================
NAVBAR SCROLL EFFECT
========================= */

window.addEventListener(

    "scroll",

    function(){

        const navbar =
        document.querySelector(
            ".navbar"
        );

        if(window.scrollY > 80){

            navbar.style.background =
            "rgba(0,0,0,0.9)";

            navbar.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.35)";

        }

        else{

            navbar.style.background =
            "rgba(5,8,22,0.55)";

            navbar.style.boxShadow =
            "none";

        }

    }

);

/* =========================
FORM SUBMIT
========================= */

document.getElementById(
    "productForm"
).addEventListener(

    "submit",

    function(e){

        e.preventDefault();

        const product = {

            name:
            document.getElementById(
                "name"
            ).value,

            mfgDate:
            document.getElementById(
                "mfgDate"
            ).value,

            expDate:
            document.getElementById(
                "expDate"
            ).value,

            quantity:
            document.getElementById(
                "quantity"
            ).value,

            location:
            document.getElementById(
                "location"
            ).value,

            price:
            document.getElementById(
                "price"
            ).value,

            cost:
            document.getElementById(
                "cost"
            ).value,

            reminderDays:
            document.getElementById(
                "reminderDays"
            ).value

        };

        addProduct(product);

        document.getElementById(
            "productForm"
        ).reset();

    }

);

/* =========================
WINDOW LOAD
========================= */

window.addEventListener(

    "DOMContentLoaded",

    function(){

        renderProducts();

        updateAnalytics();

        searchProducts();

        filterProducts();

        checkExpiryAlerts();

        animateCounters();

    }

);

/* =========================================================
END OF FILE
========================================================= */