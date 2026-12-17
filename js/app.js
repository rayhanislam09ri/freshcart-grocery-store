const categories = [
  { name: "Vegetables", icon: "🥬" }, { name: "Fruits", icon: "🍎" },
  { name: "Rice & Oil", icon: "🍚" }, { name: "Dairy", icon: "🥛" },
  { name: "Snacks", icon: "🍪" }, { name: "Household", icon: "🧼" },
];

const products = [
  { id: 1, name: "Fresh Tomato", cat: "Vegetables", icon: "🍅", unit: "1 kg", price: 80, old: 100 },
  { id: 2, name: "Green Chili", cat: "Vegetables", icon: "🌶️", unit: "250 g", price: 45, old: 60 },
  { id: 3, name: "Banana (Sagor)", cat: "Fruits", icon: "🍌", unit: "12 pcs", price: 120, old: 140 },
  { id: 4, name: "Apple", cat: "Fruits", icon: "🍎", unit: "1 kg", price: 320, old: 360 },
  { id: 5, name: "Miniket Rice", cat: "Rice & Oil", icon: "🍚", unit: "5 kg", price: 390, old: 430 },
  { id: 6, name: "Soybean Oil", cat: "Rice & Oil", icon: "🫒", unit: "2 litre", price: 340, old: 380 },
  { id: 7, name: "Fresh Milk", cat: "Dairy", icon: "🥛", unit: "1 litre", price: 90, old: 100 },
  { id: 8, name: "Farm Eggs", cat: "Dairy", icon: "🥚", unit: "12 pcs", price: 150, old: 170 },
  { id: 9, name: "Butter Cookies", cat: "Snacks", icon: "🍪", unit: "300 g", price: 110, old: 130 },
  { id: 10, name: "Laundry Soap", cat: "Household", icon: "🧼", unit: "500 g", price: 75, old: 90 },
];

const ratings = {1:[4.8,124],2:[4.6,58],3:[4.9,210],4:[4.7,96],5:[4.8,180],6:[4.5,73],7:[4.9,240],8:[4.7,132],9:[4.6,64],10:[4.4,41]};
const stock = {1:24,2:8,3:30,4:15,5:12,6:9,7:40,8:18,9:6,10:0};
let activeCat = "All";
let sortBy = "featured";
let promoApplied = false;
const cart = new Map(JSON.parse(localStorage.getItem("freshcart_cart") || "[]")
  .filter(([id]) => products.some(p => p.id === id)));
const wishlist = new Set(JSON.parse(localStorage.getItem("freshcart_wishlist") || "[]"));
const $ = (s) => document.querySelector(s);

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

function renderCats() {
  $("#cats").innerHTML = [{ name: "All", icon: "🛒" }, ...categories]
    .map(c => `<div class="cat ${c.name === activeCat ? "active" : ""}" data-cat="${c.name}">
      <span class="icon">${c.icon}</span>${c.name}</div>`).join("");
  document.querySelectorAll(".cat").forEach(el =>
    el.addEventListener("click", () => { activeCat = el.dataset.cat; $("#newsletter").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("#newsEmail").value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    $("#newsMsg").textContent = "Please enter a valid email address.";
    return;
  }
  const subs = JSON.parse(localStorage.getItem("freshcart_subscribers") || "[]");
  if (!subs.includes(email)) subs.push(email);
  localStorage.setItem("freshcart_subscribers", JSON.stringify(subs));
  $("#newsMsg").textContent = "Subscribed! Fresh offers will reach " + email;
  $("#newsEmail").value = "";
  toast("Newsletter subscription successful");
});

function addMsg(text, who) {
  const p = document.createElement("p");
  p.className = "msg " + who;
  p.textContent = text;
  $("#chatMsgs").appendChild(p);
  $("#chatMsgs").scrollTop = $("#chatMsgs").scrollHeight;
}
function botReply(q) {
  const found = products.find(p => q.includes(p.name.toLowerCase().split(" ")[0].toLowerCase())
    || q.includes(p.cat.toLowerCase().split(" ")[0]));
  if (/(salam|hello|hi|assalamu)/.test(q))
    return "Wa alaikum assalam! 😊 Ki lagbe bolun — product er dam, delivery charge ba offer niye ask korte paren.";
  if (/(delivery|charge|pathano|koto khon|time)/.test(q))
    return "Delivery charge ৳60 inside Savar, and FREE on orders of ৳1,500+. Delivery time about 45 minutes (8 AM – 10 PM).";
  if (/(offer|discount|promo|code|char)/.test(q))
    return "Today's offer: use code FRESH15 for 15% off on orders over ৳1,000. Apply it in the cart before checkout 🎉";
  if (/(order|kinbo|kinte|buy|checkout)/.test(q))
    return "Ordering is easy: tap 'Add to cart' on products, open the cart (🛒 top right), then Checkout with your name, mobile and address. Cash on delivery available.";
  if (/(payment|bkash|nagad|cash|taka dibo)/.test(q))
    return "We accept Cash on Delivery, bKash and Nagad. Pay only when your order arrives.";
  if (/(dam|price|koto)/.test(q) && found)
    return found.icon + " " + found.name + " (" + found.unit + ") — ৳" + found.price + " (was ৳" + found.old + "), rating ★" + ratings[found.id][0] + (stock[found.id] ? ", in stock." : ", currently out of stock.");
  if (found)
    return found.icon + " " + found.name + " is ৳" + found.price + " for " + found.unit + ". Search '" + found.name + "' above and tap Add to cart.";
  if (/(fresh|vegetable|shobji|fruit|fol)/.test(q))
    return "Today's fresh picks: 🍅 Fresh Tomato ৳80/kg, 🍌 Banana ৳120/dozen, 🥛 Fresh Milk ৳90/litre. See all in the Products section.";
  return "Sorry, bujhte parini 🙏 Ask me like: 'Rice er dam koto?', 'Delivery charge koto?' or 'Offer ache?'";
}
function sendChat(text) {
  if (!text.trim()) return;
  addMsg(text, "user");
  setTimeout(() => addMsg(botReply(text.toLowerCase()), "bot"), 400);
}
$("#chatBtn").onclick = () => { $("#chatPanel").hidden = false; $("#chatInput").focus(); };
$("#chatClose").onclick = () => $("#chatPanel").hidden = true;
$("#chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  sendChat($("#chatInput").value);
  $("#chatInput").value = "";
});
document.querySelectorAll("[data-q]").forEach(b => b.onclick = () => sendChat(b.dataset.q));

renderCats(); renderProducts(); }));
}

function renderProducts() {
  const q = $("#search").value.trim().toLowerCase();
  const list = products.filter(p =>
    (activeCat === "All" || p.cat === activeCat) && p.name.toLowerCase().includes(q));
  if (sortBy === "price-low") list.sort((a, b) => a.price - b.price);
  if (sortBy === "price-high") list.sort((a, b) => b.price - a.price);
  if (sortBy === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  if (sortBy === "rating") list.sort((a, b) => ratings[b.id][0] - ratings[a.id][0]);
  $("#grid").innerHTML = list.map(p => `
    <article class="card">
      <button class="wish ${wishlist.has(p.id) ? "active" : ""}" data-wish="${p.id}" aria-label="Toggle wishlist">${wishlist.has(p.id) ? "❤️" : "🤍"}</button>
      <span class="badge">-${Math.round((1 - p.price / p.old) * 100)}%</span>
      <div class="icon">${p.icon}</div>
      <h3>${p.name}</h3><small>${p.cat} · ${p.unit}</small>
      <p class="rating">★ ${ratings[p.id][0]} <span>(${ratings[p.id][1]} reviews)</span></p>
      <div class="price"><b>৳${p.price}</b><s>৳${p.old}</s></div>
      <p class="stock ${stock[p.id] === 0 ? "out" : stock[p.id] <= 8 ? "low" : ""}">${stock[p.id] === 0 ? "Out of stock" : stock[p.id] <= 8 ? "Only " + stock[p.id] + " left" : "In stock"}</p>
      <button data-add="${p.id}" ${stock[p.id] === 0 ? "disabled" : ""}>${stock[p.id] === 0 ? "Out of stock" : "Add to cart"}</button>
    </article>`).join("");
  $("#empty").hidden = list.length > 0;
  document.querySelectorAll("[data-add]").forEach(b =>
    b.addEventListener("click", () => addToCart(+b.dataset.add)));
  document.querySelectorAll("[data-wish]").forEach(b =>
    b.addEventListener("click", () => toggleWish(+b.dataset.wish)));
  $("#wishCount").textContent = wishlist.size;
}

function toggleWish(id) {
  wishlist.has(id) ? wishlist.delete(id) : wishlist.add(id);
  localStorage.setItem("freshcart_wishlist", JSON.stringify([...wishlist]));
  renderProducts();
  toast(wishlist.has(id) ? "Added to wishlist" : "Removed from wishlist");
}

function addToCart(id) {
  if (!stock[id]) return toast("Sorry, this item is out of stock");
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  toast("Added to cart");
}

function renderCart() {
  localStorage.setItem("freshcart_cart", JSON.stringify([...cart.entries()]));
  let count = 0, total = 0;
  $("#cartItems").innerHTML = [...cart.entries()].map(([id, qty]) => {
    const p = products.find(x => x.id === id);
    count += qty; total += p.price * qty;
    return `<div class="item"><div><b>${p.icon} ${p.name}</b><br><small>৳${p.price} × ${qty}</small></div>
      <div class="qty"><button data-dec="${id}">−</button> ${qty} <button data-inc="${id}">+</button></div></div>`;
  }).join("") || "<p>Your cart is empty.</p>";
  const discount = promoApplied && total >= 1000 ? Math.round(total * 0.15) : 0;
  $("#cartCount").textContent = count;
  $("#cartSubtotal").textContent = "৳" + total;
  $("#discountRow").hidden = discount === 0;
  $("#cartDiscount").textContent = "−৳" + discount;
  const payable = total - discount;
  const delivery = payable === 0 ? 0 : payable >= 1500 ? 0 : 60;
  $("#cartDelivery").textContent = delivery === 0 && payable > 0 ? "FREE" : "৳" + delivery;
  $("#cartTotal").textContent = "৳" + (payable + delivery);
  const pct = Math.min(100, Math.round(payable / 1500 * 100));
  $("#shipFill").style.width = pct + "%";
  $("#shipMsg").textContent = payable >= 1500
    ? "🎉 You unlocked FREE delivery!"
    : "Add ৳" + (1500 - payable) + " more for FREE delivery";
  document.querySelectorAll("[data-inc]").forEach(b => b.onclick = () => addToCart(+b.dataset.inc));
  document.querySelectorAll("[data-dec]").forEach(b => b.onclick = () => {
    const id = +b.dataset.dec, qty = cart.get(id) - 1;
    qty <= 0 ? cart.delete(id) : cart.set(id, qty);
    renderCart();
  });
}

$("#search").addEventListener("input", renderProducts);
$("#sort").addEventListener("change", (e) => { sortBy = e.target.value; renderProducts(); });
$("#searchBtn").onclick = () => { $("#search").focus(); $("#products").scrollIntoView({ behavior: "smooth" }); };
$("#wishBtn").onclick = () => toast(wishlist.size ? wishlist.size + " item(s) in your wishlist" : "Your wishlist is empty");
$("#cartBtn").onclick = () => $("#drawer").classList.add("open");
$("#closeCart").onclick = () => $("#drawer").classList.remove("open");
$("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
$("#copyCode").onclick = async () => { await navigator.clipboard.writeText("FRESH15"); toast("Code copied: FRESH15"); };
$("#promoBtn").onclick = () => {
  const code = $("#promoInput").value.trim().toUpperCase();
  const subtotal = [...cart.entries()].reduce((s, [id, q]) => s + products.find(p => p.id === id).price * q, 0);
  if (code !== "FRESH15") { promoApplied = false; $("#promoMsg").textContent = "Invalid promo code."; }
  else if (subtotal < 1000) { promoApplied = false; $("#promoMsg").textContent = "FRESH15 needs an order over ৳1,000. Add ৳" + (1000 - subtotal) + " more."; }
  else { promoApplied = true; $("#promoMsg").textContent = "Promo applied: 15% off 🎉"; }
  renderCart();
};
$("#checkout").onclick = () => {
  if (!cart.size) return toast("Cart is empty");
  $("#drawer").classList.remove("open");
  $("#checkoutModal").hidden = false;
};
$("#closeModal").onclick = () => $("#checkoutModal").hidden = true;
$("#checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#coName").value.trim(), phone = $("#coPhone").value.trim(), addr = $("#coAddress").value.trim();
  const err = name.length < 3 ? "Please enter your name."
    : !/^01[3-9]\d{8}$/.test(phone) ? "Enter a valid Bangladeshi mobile number (01XXXXXXXXX)."
    : addr.length < 10 ? "Please enter your full delivery address." : "";
  $("#coError").textContent = err;
  if (err) return;
  const items = [...cart.entries()].map(([id, qty]) => {
    const p = products.find(x => x.id === id);
    return { id, name: p.name, price: p.price, qty };
  });
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = promoApplied && subtotal >= 1000 ? Math.round(subtotal * 0.15) : 0;
  const delivery = subtotal - discount >= 1500 ? 0 : 60;
  const order = {
    id: "FC-" + Date.now().toString(36).toUpperCase(),
    date: new Date().toISOString(), name, phone, address: addr,
    payment: $("#coPayment").value, items, subtotal, discount, delivery,
    total: subtotal - discount + delivery, status: "Pending"
  };
  const orders = JSON.parse(localStorage.getItem("freshcart_orders") || "[]");
  orders.push(order);
  localStorage.setItem("freshcart_orders", JSON.stringify(orders));
  cart.clear(); promoApplied = false; renderCart();
  $("#orderSuccess").hidden = false;
  $("#orderSuccess").innerHTML = "✅ <b>Order placed successfully!</b><br>Order ID: <b>" + order.id +
    "</b><br>Total: ৳" + order.total + " (" + order.payment + ")<br>Delivery within 45 minutes to your address.";
  toast("Order " + order.id + " placed. Thank you!");
});

renderCats();
renderProducts();
renderCart();
