let person = "";
let skin = "";

const oils = {
    vanilla: { name: "Velvet Vanilla & Orchid", price: 3240, text: "Rich, deep moisture for dry skin that needs extra care." },
    jasmine: { name: "Midnight Jasmine & Orchid", price: 3420, text: "A gentle, calming oil that works while sensitive skin rests overnight." },
    gold: { name: "Golden Glow Shimmer Oil", price: 3780, text: "Light everyday moisture with a soft shimmer that glows all day." },
    sandal: { name: "Sandalwood Grooming Oil", price: 3060, text: "Softens rough beards and soothes dry skin after shaving." },
    cedar: { name: "Cedarwood & Black Orchid", price: 3420, text: "Fast-absorbing, non-greasy moisture with a warm woody scent." },
    babyPure: { name: "Pure Gentle Baby Orchid Oil", price: 2520, text: "Fragrance-free and tear-free, made for delicate newborn skin." },
    babyNight: { name: "Chamomile & Orchid Night Oil", price: 2700, text: "Calming chamomile for a gentle bedtime massage." }
};

function chooseOil() {
    if (person === "baby") {
        if (skin === "sensitive") {
            return oils.babyPure;
        }
        return oils.babyNight;
    } else if (person === "men") {
        if (skin === "dry") {
            return oils.sandal;
        }
        return oils.cedar;
    } else {
        if (skin === "dry") {
            return oils.vanilla;
        } else if (skin === "sensitive") {
            return oils.jasmine;
        }
        return oils.gold;
    }
}

function showResult() {
    if (person === "" || skin === "") {
        document.getElementById("result-name").textContent = "Now pick the other option";
        return;
    }

    const oil = chooseOil();
    document.getElementById("result-name").textContent = oil.name;
    document.getElementById("result-text").textContent = oil.text;
    document.getElementById("result-price").textContent = oil.price.toLocaleString() + "/- after 10% off";
    document.getElementById("result-link").classList.remove("hidden");
}

function selectPill(button) {
    const group = button.dataset.group;
    const others = document.querySelectorAll('.pill[data-group="' + group + '"]');

    for (let i = 0; i < others.length; i++) {
        others[i].classList.remove("active");
    }
    button.classList.add("active");

    if (group === "person") {
        person = button.dataset.value;
    } else {
        skin = button.dataset.value;
    }

    showResult();
}

const pills = document.querySelectorAll(".pill");

for (let i = 0; i < pills.length; i++) {
    pills[i].addEventListener("click", function () {
        selectPill(pills[i]);
    });
}
