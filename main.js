// ============================================================
// PHẦN 1: KHỞI TẠO DỮ LIỆU & CONSTRUCTOR
// ============================================================

// 1. Constructor Product (Thêm thuộc tính isDeleted)
function Product(id, name, price, quantity, category) {
    this.id = id.toString(); // Yêu cầu: ID là chuỗi
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = quantity > 0;
    this.isDeleted = false; // Yêu cầu: Mặc định là chưa xoá
}

// 2. Dữ liệu mẫu (Giả lập CSDL)
let products = [
    new Product("1", "iPhone 15 Pro", 30000000, 10, "Electronics"),
    new Product("2", "Samsung S24", 25000000, 5, "Electronics"),
    new Product("3", "Laptop Dell", 45000000, 0, "Electronics"),
];

// 3. Constructor Comment
function Comment(id, productId, content, author) {
    this.id = id.toString();
    this.productId = productId.toString();
    this.content = content;
    this.author = author;
    this.createdAt = new Date().toISOString();
}

let comments = []; // Kho chứa comment

// ============================================================
// PHẦN 2: CÁC CHỨC NĂNG XỬ LÝ PRODUCT
// ============================================================

// Hàm lấy ID tự động tăng (Max ID + 1)
function generateProductId() {
    if (products.length === 0) return "1";
    // Tìm maxId bằng cách chuyển id sang số
    const maxId = Math.max(...products.map(p => parseInt(p.id)));
    return (maxId + 1).toString();
}

// CHỨC NĂNG 1: Tạo mới Product (Auto ID)
function createProduct(name, price, quantity, category) {
    const newId = generateProductId();
    const newProduct = new Product(newId, name, price, quantity, category);
    products.push(newProduct);
    console.log(`✅ Đã thêm sản phẩm: ${name} (ID: ${newId})`);
}

// CHỨC NĂNG 2: Xoá mềm (Soft Delete)
function softDeleteProduct(id) {
    const product = products.find(p => p.id === id.toString());
    if (product) {
        product.isDeleted = true;
        console.log(`🗑️ Đã xoá mềm sản phẩm ID: ${id}`);
    } else {
        console.log(`❌ Không tìm thấy sản phẩm ID: ${id}`);
    }
}

// CHỨC NĂNG 3: Hiển thị danh sách (Gạch ngang nếu xoá mềm)
function displayProducts() {
    console.log("\n--- DANH SÁCH SẢN PHẨM ---");
    products.forEach(p => {
        if (p.isDeleted) {
            // Sử dụng CSS trong Console để gạch ngang chữ
            console.log(`%c[Đã xoá] ID:${p.id} - ${p.name}`, "text-decoration: line-through; color: red");
        } else {
            console.log(`ID:${p.id} - ${p.name} - Giá: ${p.price}`);
        }
    });
    console.log("--------------------------\n");
}

// ============================================================
// PHẦN 3: CRUD CHO COMMENTS
// ============================================================

// 1. Create Comment
function createComment(productId, content, author) {
    // Tìm xem product có tồn tại không
    const productExists = products.some(p => p.id === productId.toString() && !p.isDeleted);
    if (!productExists) {
        console.log(`❌ Không thể bình luận. Sản phẩm ID ${productId} không tồn tại hoặc đã bị xoá.`);
        return;
    }

    // Auto ID cho comment
    const maxId = comments.length > 0 ? Math.max(...comments.map(c => parseInt(c.id))) : 0;
    const newId = (maxId + 1).toString();

    const newComment = new Comment(newId, productId, content, author);
    comments.push(newComment);
    console.log(`💬 ${author} đã bình luận vào SP ${productId}: "${content}"`);
}

// 2. Read Comments (Lấy comment theo Product ID)
function getCommentsByProduct(productId) {
    const list = comments.filter(c => c.productId === productId.toString());
    console.log(`\n--- Bình luận cho SP ID: ${productId} ---`);
    if (list.length === 0) console.log("(Chưa có bình luận nào)");
    list.forEach(c => console.log(`[${c.id}] ${c.author}: ${c.content}`));
}

// 3. Update Comment
function updateComment(id, newContent) {
    const comment = comments.find(c => c.id === id.toString());
    if (comment) {
        comment.content = newContent;
        console.log(`✏️ Đã sửa comment ID ${id} thành: "${newContent}"`);
    } else {
        console.log("❌ Không tìm thấy comment để sửa");
    }
}

// 4. Delete Comment (Xoá cứng khỏi mảng)
function deleteComment(id) {
    const initialLength = comments.length;
    comments = comments.filter(c => c.id !== id.toString());
    
    if (comments.length < initialLength) {
        console.log(`🗑️ Đã xoá comment ID ${id}`);
    } else {
        console.log("❌ Không tìm thấy comment để xoá");
    }
}

// ============================================================
// PHẦN 4: CHẠY THỬ NGHIỆM (DEMO)
// ============================================================

console.log("=== BẮT ĐẦU DEMO ===");

// 1. Thêm sản phẩm mới (để test ID tự tăng -> sẽ là ID "4")
createProduct("Tai nghe Sony", 2000000, 15, "Accessories");

// 2. Xoá mềm sản phẩm ID 2 (Samsung)
softDeleteProduct("2");

// 3. Hiển thị danh sách (Kiểm tra gạch ngang trong Console F12)
displayProducts();

// 4. Test CRUD Comment
createComment("1", "iPhone này đẹp quá!", "Minh Quân"); // Tạo comment cho SP 1
createComment("1", "Giá hơi cao nhỉ?", "Người lạ");     // Tạo thêm comment cho SP 1
createComment("2", "Máy này còn không shop?", "Khách"); // Thử comment vào SP đã xoá (Sẽ báo lỗi nếu logic chặt, hoặc cho phép tuỳ logic)

getCommentsByProduct("1"); // Xem comment SP 1

updateComment("1", "iPhone này QUÁ ĐẸP!"); // Sửa comment ID 1
deleteComment("2"); // Xoá comment ID 2

getCommentsByProduct("1"); // Xem lại kết quả