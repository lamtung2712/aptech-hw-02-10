let products = [
  { id: 1, name: "Laptop", price: 1500 },
  { id: 2, name: "Phone", price: 800 },
  { id: 3, name: "Tablet", price: 600 }
];

function getProductById(id) {
  return products.find(p => p.id === id);
}


function getTotalPrice() {
  return products.reduce((sum, p) => sum + p.price, 0);
}


products.push({ id: 4, name: "Headphone", price: 200 });


let expensive = products.filter(p => p.price > 700).map(p => p.name);

console.log("Sản phẩm có id=2:", getProductById(2));
console.log("Tổng giá:", getTotalPrice());
console.log("Danh sách giá > 700:", expensive);
console.log("Danh sách sản phẩm:", products);
