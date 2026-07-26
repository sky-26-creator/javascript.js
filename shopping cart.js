const cart = [
    { item: "Laptop", price: 1000, quantity: 1 },
    { item: "Phone", price: 500, quantity: 2 },
    { item: "Headphones", price: 100, quantity: 3 }
];
const totalPrice = cart.reduce((sum,product) => sum+product.price,0);
console.log(`Total Price: $${totalPrice}`);
const costly = cart.filter(product => product.price > 100);
console.log(costly);