// ==================== SPECIFIC PRODUCT IMAGES ====================
let products = [
  { id: 1, name: "Wireless Noise Cancelling Headphones", price: 2499, category: "electronics", rating: 4.5, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e" },
  { id: 2, name: "Oversized Denim Jacket", price: 1899, category: "fashion", rating: 4.3, img: "https://images.unsplash.com/photo-1544967273-6a8c2c8c8e8e" },
  { id: 3, name: "Stainless Steel Water Bottle", price: 699, category: "home", rating: 4.7, img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8" },
  { id: 4, name: "Smart LED Desk Lamp", price: 1299, category: "electronics", rating: 4.4, img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c" },
  { id: 5, name: "Matte Liquid Lipstick Set", price: 899, category: "beauty", rating: 4.6, img: "https://images.unsplash.com/photo-1625772299848-2b8fadd6f3e8" },
  { id: 6, name: "Premium Cotton Oversized T-Shirt", price: 599, category: "fashion", rating: 4.2, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab" },
  { id: 7, name: "Wireless Bluetooth Earbuds", price: 1499, category: "electronics", rating: 4.5, img: "https://images.unsplash.com/photo-1610438237133-2c5c8c0c8b8e" },
  { id: 8, name: "Ceramic Coffee Mug Set", price: 799, category: "home", rating: 4.8, img: "https://images.unsplash.com/photo-1514228742587-6b0d1f9c8b8e" },
  { id: 9, name: "High Waist Stretch Jeans", price: 1699, category: "fashion", rating: 4.1, img: "https://images.unsplash.com/photo-1542272604-787c3835535d" },
  { id: 10, name: "Vitamin C Glow Face Serum", price: 1299, category: "beauty", rating: 4.6, img: "https://images.unsplash.com/photo-1625772299848-2b8fadd6f3e8" }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Render Products
function renderProducts(filteredProducts, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = '';
  
  filteredProducts.forEach(product => {
    container.innerHTML += `
      <div class="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group">
        <div class="relative">
          <img src="${product.img}" class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300">
          <div class="absolute top-3 right-3 bg-white px-3 py-1 rounded-2xl text-sm font-medium shadow">⭐ ${product.rating}</div>
        </div>
        <div class="p-5">
          <h3 class="font-semibold text-lg line-clamp-2 h-14">${product.name}</h3>
          <p class="text-purple-600 font-bold text-2xl mt-3">₹${product.price}</p>
          <button onclick="addToCart(${product.id})" class="mt-5 w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-2xl font-semibold transition">
            Add to Cart
          </button>
        </div>
      </div>`;
  });
}

// Add to Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();

  const toast = document.createElement('div');
  toast.className = "fixed bottom-6 right-6 bg-green-600 text-white px-6 py-4 rounded-2xl shadow-2xl z-50";
  toast.textContent = `✅ ${product.name} added to cart`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}

function filterProducts() {
  const search = document.getElementById('search').value.toLowerCase();
  const category = document.getElementById('category').value;
  
  let filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search);
    const matchCategory = !category || p.category === category;
    return matchSearch && matchCategory;
  });

  renderProducts(filtered, 'products-grid');
}

function updateCartCount() {
  document.getElementById('cart-count').textContent = cart.reduce((a, b) => a + b.quantity, 0);
}

function renderCart() {
  const container = document.getElementById('cart-items');
  if (!container) return;
  container.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = `<p class="text-center text-gray-500 text-xl py-20">Your cart is empty</p>`;
    document.getElementById('total-amount').textContent = '₹0';
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    container.innerHTML += `
      <div class="flex gap-6 bg-white p-6 rounded-3xl shadow">
        <img src="${item.img}" class="w-28 h-28 object-cover rounded-2xl">
        <div class="flex-1">
          <h3 class="font-semibold">${item.name}</h3>
          <p class="text-purple-600 font-bold">₹${item.price} × ${item.quantity}</p>
          <div class="flex gap-4 mt-4">
            <button onclick="changeQuantity(${index}, -1)" class="px-4 py-2 border rounded-xl">-</button>
            <span class="py-2">${item.quantity}</span>
            <button onclick="changeQuantity(${index}, 1)" class="px-4 py-2 border rounded-xl">+</button>
            <button onclick="removeFromCart(${index})" class="ml-auto text-red-500">Remove</button>
          </div>
        </div>
      </div>`;
  });

  document.getElementById('total-amount').textContent = `₹${total}`;
}

function changeQuantity(index, change) {
  cart[index].quantity += change;
  if (cart[index].quantity < 1) cart[index].quantity = 1;
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function placeOrder() {
  if (cart.length === 0) return;
  alert("🎉 Order Placed Successfully!\n\nThank you for shopping at ShopVibe.\n(This is a demo for presentation)");
  cart = [];
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('featured-products')) renderProducts(products.slice(0,8), 'featured-products');
  if (document.getElementById('products-grid')) renderProducts(products, 'products-grid');
  if (document.getElementById('cart-items')) renderCart();
  updateCartCount();
});