
let originalPrices = [450, 20, 45, 30, 65];

let mapResult = originalPrices.map((cost) => {
    return cost + 150;
});

console.log("Map:", mapResult);

let filteroriginalPrices = mapResult.filter((cost) => {
    return cost >= 50 && cost <= 450;
});

console.log("Filter:", filteroriginalPrices);

let t = filteroriginalPrices.reduce((acc, cost) => {
    return acc + cost;
}, 0);

console.log("Total:", t);
