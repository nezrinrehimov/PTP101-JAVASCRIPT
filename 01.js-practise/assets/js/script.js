//1
let numbers = [12, 7, 3, 9, 6, 15, 8];
let arr = [];
for (let i = 0; i < numbers.length; i++) {
    arr.push(numbers[i] ** 2);
}
console.log(arr);
//2
let countries = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Austria",
  "Azerbaijan", "Bahamas", "Bahrain", "Brazil", "British Virgin Islands",
  "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Estonia", "Ethiopia",
  "Falkland Islands", "Faroe Islands"
];
//2.1
for (let i = 0; i < countries.length; i++) {
  console.log(countries[i] + " - " + countries[i].length);
}
//2.2
for (let i = 0; i < countries.length; i++) {
  let country = countries[i];
  let firstChar = country[0].toUpperCase();         
  let lastChar = country[country.length - 1].toUpperCase(); 

  if (firstChar === 'A' && lastChar === 'A') {
    console.log(country);
  }
}
//3
const webTechs = ["HTML", "CSS", "JS", "React", "JS", "Redux", "Node", "JS", "MongDB"];
let longTechs = [];

for (let i = 0; i < webTechs.length; i++) {
  if (webTechs[i].length > 4) {
    longTechs.push(webTechs[i]);
  }
}

console.log(longTechs);
//4
const products = [
  { id: 1, title: "Smartphone", price: 799.99, category: "Electronics" },
  { id: 2, title: "Smartwatch", price: 249.99, category: "Electronics" },
  { id: 3, title: "Laptop", price: 1299.99, category: "Computers" },
  { id: 4, title: "Gaming PC", price: 1599.99, category: "Computers" },
  { id: 5, title: "Coffee Maker", price: 99.99, category: "Home Appliances" },
  { id: 6, title: "Air Fryer", price: 149.99, category: "Home Appliances" },
  { id: 7, title: "Headphones", price: 199.99, category: "Audio" },
  { id: 8, title: "Bluetooth Speaker", price: 89.99, category: "Audio" },
  { id: 9, title: "Smart TV", price: 699.99, category: "TV & Entertainment" },
  { id: 10, title: "Projector", price: 299.99, category: "TV & Entertainment" }
];
//4.1
console.log("Products with price > 500:");
for (let i = 0; i < products.length; i++) {
  if (products[i].price > 500) {
    console.log(products[i].title + " - $" + products[i].price);
  }
}
//4.2
let total = 0;
for (let i = 0; i < products.length; i++) {
  total += products[i].price;
}
let average = total / products.length;

console.log( total.toFixed(2));       
console.log(average.toFixed(2));  
//4.3
let computers = [];
for (let i = 0; i < products.length; i++) {
  if (products[i].category === "Computers") {
    computers.push(products[i]);
  }
}
console.log( computers);
//4.4
let cheapest = products[0]; 

for (let i = 1; i < products.length; i++) {
  if (products[i].price < cheapest.price) {
    cheapest = products[i];
  }
}

console.log(cheapest.title +  cheapest.price);