// ==========================
// Setup & Data
// ==========================
const products = [
    { name: 'chocolate', quantity: 25 },
    { name: 'cucumbers', quantity: 10 },
    { name: 'wraps', quantity: 5 },
    { name: 'chicken', quantity: 15 },
    { name: 'milk', quantity: 7 }
];

const lowStockLimit = 5;

// ==========================
// Part 1: Break - Stop at First Low Stock
// ==========================
for (let index in products) {
    // TODO: Use lowStockLimit instead of hardcoding
    if (products[index].quantity <= lowStockLimit) {
        console.log(`${products[index].name} is low on stock!`);
        break; // Stops loop at first low stock
    }
}

// ==========================
// Part 2: For Loop - Display All Items
// ==========================
for (let product of products) {
    console.log(`${product.name} : ${product.quantity}`);
}

// ==========================
// Part 3: While Loop - Restock Until Full
// ==========================
// TODO: Choose one product to restock
let restockIndex = 2; // Example: restocking 'wraps'

while (products[restockIndex].quantity < 25) {
    products[restockIndex].quantity++;
    // Optional: console.log(`${products[restockIndex].name} restocked to ${products[restockIndex].quantity}`);
}

// ==========================
// Part 4: do...while Loop - Add New Items
// ==========================
const newItems = [];
let index = 0;

do {
    // TODO: Replace this with new objects to simulate adding new products
    newItems.push(products[index]);
    index++;
} while (newItems.length < 3);

console.log("New items added:", newItems);

// ==========================
// Part 5: Nested Loops - Check For Duplicates
// ==========================
const duplicateOrders = [];
const newShipment = ["apples", "bakewell tarts", "water", "milk", "chicken"];

for (let i = 0; i < newShipment.length; i++) {
    for (let j = 0; j < products.length; j++) {
        // TODO: Make comparison case-insensitive if needed
        if (newShipment[i] === products[j].name) {
            duplicateOrders.push(products[j].name);
            break; // Stop inner loop after finding a duplicate
        }
    }
}

console.log("Duplicate items:", duplicateOrders);
