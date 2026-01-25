// --- CÂU 1: Khai báo Constructor Function ---
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}
console.log("Câu 1: Đã tạo constructor Product");

// --- CÂU 2: Khởi tạo mảng products ---
const products = [
    new Product(1, "iPhone 15 Pro", 30000000, 10, "Electronics", true),
    new Product(2, "Samsung S24", 25000000, 5, "Electronics", true),
    new Product(3, "Laptop Dell", 45000000, 0, "Electronics", true),
    new Product(4, "Tai nghe Airpods", 5000000, 20, "Accessories", true),
    new Product(5, "Ốp lưng", 150000, 100, "Accessories", true),
    new Product(6, "Cáp sạc", 200000, 0, "Accessories", false)
];
console.log("Câu 2: Danh sách sản phẩm", products);

// --- CÂU 3: Mảng chỉ chứa Name và Price ---
const namesAndPrices = products.map(p => ({
    name: p.name,
    price: p.price
}));
console.log("Câu 3:", namesAndPrices);

// --- CÂU 4: Lọc sản phẩm còn hàng ---
const inStock = products.filter(p => p.quantity > 0);
console.log("Câu 4: SP còn hàng", inStock);

// --- CÂU 5: Có sản phẩm giá > 30 triệu không? ---
const hasExpensive = products.some(p => p.price > 30000000);
console.log("Câu 5: Có SP > 30tr?", hasExpensive);

// --- CÂU 6: Tất cả 'Accessories' có đang bán không? ---
const accessories = products.filter(p => p.category === "Accessories");
const allAvailable = accessories.every(p => p.isAvailable === true);
console.log("Câu 6: Tất cả phụ kiện đang bán?", allAvailable);

// --- CÂU 7: Tổng giá trị kho hàng ---
const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
console.log("Câu 7: Tổng giá trị kho =", totalValue.toLocaleString('vi-VN'));

// --- CÂU 8: Dùng for...of in thông tin ---
console.log("--- Câu 8 ---");
for (const p of products) {
    console.log(`${p.name} - ${p.category} - ${p.isAvailable ? "Bán" : "Ngừng"}`);
}

// --- CÂU 9: Dùng for...in duyệt thuộc tính SP đầu tiên ---
console.log("--- Câu 9 ---");
for (const key in products[0]) {
    console.log(`${key}: ${products[0][key]}`);
}

// --- CÂU 10: Tên các SP đang bán và còn hàng ---
const sellingItems = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);
console.log("Câu 10:", sellingItems);