const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

const APPLE = 67;
const BANANA = 89;

function processData() {
    let username = PARAMS.get("name");
    let payment = PARAMS.get("money");
    let fruitPicked = PARAMS.get("fruit");
    let priceOfFruit;

    document.getElementById("greetings").innerText = `Hello, ${username}!`;

    if (fruitPicked == "Apple") {
        priceOfFruit = APPLE;
    }
    else if (fruitPicked == "Banana") {
        priceOfFruit = BANANA;
    }

    let totalCostOfUser = Number(PARAMS.get("fruitNumber")) * priceOfFruit;

    document.getElementById("totalCost").innerText = `The total cost is $${totalCostOfUser}!`;

    if (payment > totalCostOfUser) {
        let change = payment - totalCostOfUser;
        document.getElementById("changeOfUser").innerText = `Your change is $${change}. Thank you for shopping!`;

    }
    else if (payment < totalCostOfUser) {
        document.getElementById("changeOfUser").innerText = `Oh no! you dont have enough money! The total cost is $${totalCostOfUser},and you only have $${payment}`;
    }
    else if (payment == totalCostOfUser) {
        document.getElementById("changeOfUser").innerText = `You dont have change! You paid the right amount.`;
    }
}