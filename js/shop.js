const whatsappNumber = "256755163639";
const freeDeliveryAt = 5000;
let basket = []; 

function filterProducts(category) {
    const products = document.querySelectorAll(".product");

    for (let i = 0; i < products.length; i++) {
        if (category === "all" || products[i].dataset.category === category) {
            products[i].classList.remove("hidden");
        } else {
            products[i].classList.add("hidden");
        }
    }
}



function getTotal() {
    let total = 0;
    basket.forEach(item => {
        total += item.price * item.qty;
    });
    return total;
}

function addToBasket(name, price) {
    for (let i = 0; i < basket.length; i++) {
        if (basket[i].name === name) {
            basket[i].qty = basket[i].qty + 1;
            showBasket();
            return;
        }
    }
    basket.push({ name: name, price: price, qty: 1 });
    showBasket();
}


function removeFromBasket(index) {
    if (basket[index].qty > 1) {
        basket[index].qty = basket[index].qty - 1;
    } else {
        basket.splice(index, 1);
    }
    showBasket();
}

function showBasket() {
    const list = document.getElementById("basket-list");
    const total = getTotal();
    const bar = document.getElementById("progress-bar");
    const delivery = document.getElementById("delivery");

    list.innerHTML = "";
    for (let i = 0; i < basket.length; i++) {
        const item = basket[i];
        const row = document.createElement("li");
        row.innerHTML = "<span>" + item.qty + " × " + item.name + "</span>";

        const button = document.createElement("button");
        button.type = "button";
        button.className = "remove";
        button.textContent = "Remove";
        button.setAttribute("aria-label", "Remove one " + item.name);
        button.addEventListener("click", function () {
            removeFromBasket(i);
        });

        row.appendChild(button);
        list.appendChild(row);
    }

    if (basket.length === 0) {
        document.getElementById("basket-empty").classList.remove("hidden");
    } else {
        document.getElementById("basket-empty").classList.add("hidden");
    }

    document.getElementById("basket-total").textContent = total.toLocaleString() + "/-";

    let percent = (total / freeDeliveryAt) * 100;
    if (percent > 100) {
        percent = 100;
    }
    bar.style.width = percent + "%";

    if (total >= freeDeliveryAt) {
        delivery.textContent = "You get FREE delivery in Kampala!";
        delivery.classList.add("free");
        bar.classList.add("full");
    } else {
        const left = freeDeliveryAt - total;
        delivery.textContent = "Add " + left.toLocaleString() + "/- more for free Kampala delivery.";
        delivery.classList.remove("free");
        bar.classList.remove("full");
    }
}

function sendOrder(event) {
    event.preventDefault();
    const note = document.getElementById("order-note");

    if (basket.length === 0) {
        note.textContent = "Please add at least one oil first.";
        return;
    }

    const name = document.getElementById("customer-name").value;
    const phone = document.getElementById("customer-phone").value;
    const area = document.getElementById("customer-area").value;
    const total = getTotal();

    let message = "New order from " + name + " (" + phone + ")\n";
    message = message + "Delivery area: " + area + "\n\n";
    for (let i = 0; i < basket.length; i++) {
        message = message + basket[i].qty + " × " + basket[i].name + "\n";
    }
    message = message + "\nTotal: " + total.toLocaleString() + "/-";

    if (total >= freeDeliveryAt) {
        message = message + "\nFree Kampala delivery";
    }

    note.textContent = "Opening WhatsApp...";
    window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message), "_blank");
}

const filterButtons = document.querySelectorAll(".pill");
for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active");
        }
        filterButtons[i].classList.add("active");
        filterProducts(filterButtons[i].dataset.filter);
    });
}

const addButtons = document.querySelectorAll(".add");
for (let i = 0; i < addButtons.length; i++) {
    addButtons[i].addEventListener("click", function () {
        addToBasket(addButtons[i].dataset.name, Number(addButtons[i].dataset.price));
    });
}

document.getElementById("order-form").addEventListener("submit", sendOrder);
