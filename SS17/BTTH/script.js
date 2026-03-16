// 1. Dữ liệu các sản phẩm
const products = [
  {
    id: 1,
    name: "Bánh Chưng Tranh Khúc",
    price: 150000,
    image: "./img/banhchung.webp",
  },
  {
    id: 2,
    name: "Giò Lụa Ước Lễ",
    price: 180000,
    image: "./img/giolua.jpg",
  },
  {
    id: 3,
    name: "Cành Đào Nhật Tân",
    price: 500000,
    image: "./img/canhdao.webp",
  },
  {
    id: 4,
    name: "Mứt Tết Thập Cẩm",
    price: 120000,
    image: "./img/muttet.webp",
  },
  {
    id: 5,
    name: "Lì Xì May Mắn",
    price: 20000,
    image: "./img/lixi.webp",
  },
  {
    id: 6,
    name: "Dưa Hấu Khắc Chữ",
    price: 60000,
    image: "./img/duahau.jpg",
  },
];

// 2. Biến lưu trữ giỏ hàng
let cart = [];

// Hàm định dạng tiền tệ Việt Nam (viết rút gọn do chỉ có 1 dòng return)
const formatCurrency = (number) => number.toLocaleString("vi-VN") + " đ";

// 3. Hàm hiển thị danh sách sản phẩm (Dùng map và join)
const renderProducts = () => {
  const productList = document.getElementById("product-list");

  // map() trả về mảng các chuỗi HTML, join('') ghép chúng thành 1 chuỗi liền mạch
  productList.innerHTML = products
    .map(
      (product) => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p class="price">${formatCurrency(product.price)}</p>
      <button class="btn-add" onclick="addToCart(${product.id})">Thêm vào giỏ</button>
    </div>
  `,
    )
    .join("");
};

// 4. Hàm thêm sản phẩm vào giỏ hàng
const addToCart = (productId) => {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.product.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ product, quantity: 1 });
  }

  renderCart();
};

// 5. Hàm xóa/giảm số lượng sản phẩm
const removeFromCart = (index) => {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart.splice(index, 1);
  }

  renderCart();
};

// 6. Hàm hiển thị giỏ hàng và tính tổng tiền (Dùng map và reduce)
const renderCart = () => {
  const cartList = document.getElementById("cart-list");
  const totalPriceEl = document.getElementById("total-price");

  // Xử lý giỏ hàng trống sớm (Early return)
  if (cart.length === 0) {
    cartList.innerHTML = '<li class="empty-msg">Chưa có món nào...</li>';
    totalPriceEl.textContent = "0 đ";
    return;
  }

  // Render danh sách bằng map
  cartList.innerHTML = cart
    .map((item, index) => {
      const itemTotal = item.product.price * item.quantity;
      return `
      <li>
        <div>
          <span class="cart-item-name">${item.product.name} <strong style="color:#c0392b">(x${item.quantity})</strong></span>
        </div>
        <div>
          <span class="cart-item-price">${formatCurrency(itemTotal)}</span>
          <button class="btn-remove" onclick="removeFromCart(${index})" title="Xóa/Giảm bớt">X</button>
        </div>
      </li>
    `;
    })
    .join("");

  // Tính tổng tiền bằng reduce thay vì vòng lặp for/forEach
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  totalPriceEl.textContent = formatCurrency(total);
};

// 7. Hàm xử lý thanh toán
const checkout = () => {
  if (cart.length === 0) {
    alert("Giỏ hàng của bạn đang trống. Hãy chọn thêm vài món đồ Tết nhé!");
    return;
  }

  const currentTotal = document.getElementById("total-price").textContent;
  const confirmCheckout = confirm(
    `Bạn có chắc chắn muốn thanh toán tổng cộng ${currentTotal} không?`,
  );

  if (confirmCheckout) {
    alert(
      "🎉 Đặt hàng thành công! Chúc bạn một năm mới An Khang Thịnh Vượng! 🧧",
    );
    cart = [];
    renderCart();
  }
};

// 8. Khởi tạo khi DOM đã tải xong
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
});
