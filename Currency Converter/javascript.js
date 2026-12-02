const Base_url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

let exchange = document.querySelectorAll(".exchange select");
let btn = document.querySelector("form button");
let fromCur = document.querySelector(".from select");
let toCur = document.querySelector(".to select");
let mesg = document.querySelector(".mesg");

for (let select of exchange) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
};
for (let select of exchange) {
    updateFlag(select);
}

let updateExchange = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal <= 0) {
        amtVal = 1;
        amount.value = "1";
    }

    const url = `${Base_url}/${fromCur.value.toLowerCase()}.json`;

    try {
        let response = await fetch(url);
        let data = await response.json();
        let rate = data[fromCur.value.toLowerCase()][toCur.value.toLowerCase()];

        let finalAmount = (amtVal * rate).toFixed(2);
        mesg.innerText = `${amtVal} ${fromCur.value} = ${finalAmount} ${toCur.value}`;
    } catch (err) {
        mesg.innerText = "Rate not available. Try another currency.";
    }
};

btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchange();
});

window.addEventListener("load", () => {
    updateExchange();
});
