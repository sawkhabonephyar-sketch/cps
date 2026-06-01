// ==========================================================================
// ၁။ HERO BANNER SLIDER LOGIC
// ==========================================================================
let currentSlideIndex = 0;
const bannerSlides = document.querySelectorAll('.banner-slide');
const sliderDots = document.querySelectorAll('.slider-dots .dot');
let bannerTimer = null;

function showBannerSlide(index) {
  if (bannerSlides.length === 0) return;
  if (index >= bannerSlides.length) currentSlideIndex = 0;
  else if (index < 0) currentSlideIndex = bannerSlides.length - 1;
  else currentSlideIndex = index;

  bannerSlides.forEach(slide => slide.classList.remove('active'));
  sliderDots.forEach(dot => dot.classList.remove('active'));

  bannerSlides[currentSlideIndex].classList.add('active');
  if (sliderDots[currentSlideIndex]) sliderDots[currentSlideIndex].classList.add('active');
}

function moveBannerSlide(step) { showBannerSlide(currentSlideIndex + step); resetBannerTimer(); }
function currentBannerSlide(index) { showBannerSlide(index); resetBannerTimer(); }
function resetBannerTimer() { clearInterval(bannerTimer); bannerTimer = setInterval(() => { moveBannerSlide(1); }, 5000); }

// ==========================================================================
// ၂။ PRODUCT SLIDER MOUSE DRAG LOGIC
// ==========================================================================
const slider = document.getElementById('sliderContainer');
let isDown = false; let startX; let scrollLeft;

if (slider) {
  slider.addEventListener('mousedown', (e) => { isDown = true; slider.classList.add('dragging-active'); startX = e.pageX - slider.offsetLeft; scrollLeft = slider.scrollLeft; });
  slider.addEventListener('mouseleave', () => { isDown = false; slider.classList.remove('dragging-active'); });
  slider.addEventListener('mouseup', () => { isDown = false; slider.classList.remove('dragging-active'); });
  slider.addEventListener('mousemove', (e) => { if (!isDown) return; e.preventDefault(); const x = e.pageX - slider.offsetLeft; const walk = (x - startX) * 2; slider.scrollLeft = scrollLeft - walk; });
}

// ==========================================================================
// ၃။ DYNAMIC PRODUCT DETAIL VIEW LOGIC
// ==========================================================================
function viewProductDetail(name, price, img, desc) {
  const productData = { name: name, price: price, img: img, desc: desc };
  localStorage.setItem('selectedProduct', JSON.stringify(productData));
  window.location.href = 'productdetail.html';
}

function loadProductDetailData() {
  const detailName = document.getElementById('detailProductName');
  const detailPrice = document.getElementById('detailProductPrice');
  const detailImg = document.getElementById('detailProductImg');
  const detailDesc = document.getElementById('detailProductDesc');

  if (!detailName || !detailPrice || !detailImg) return;
  const savedProduct = localStorage.getItem('selectedProduct');
  
  if (savedProduct) {
    const product = JSON.parse(savedProduct);
    detailName.textContent = product.name;
    detailPrice.textContent = `$${parseFloat(product.price).toFixed(2)}`;
    detailImg.src = product.img;
    if (detailDesc) detailDesc.textContent = product.desc;
  }
}

// index.html ကနေ တိုက်ရိုက် Add to Cart နှိပ်ရင် အလုပ်လုပ်မယ့် function
function directAddToCart(name, price, img) {
  let cart = getCart();
  const existingItem = cart.find(item => item.name === name);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price: parseFloat(price), img, quantity: 1 });
  }
  
  saveCart(cart);
  
  // Alert ပြပြီးတာနဲ့ cart.html စာမျက်နှာဆီ အလိုအလျောက် ပို့ပေးမယ်
  alert(`"${name}" ကို Cart ထဲသို့ ထည့်ပြီးပါပြီ။`);
  window.location.href = 'cart.html'; 
}

// productdetail.html ထဲက Add to Cart ကိုနှိပ်ရင် အလုပ်လုပ်မယ့် function
function handleDetailAddToCart() {
  const name = document.getElementById('detailProductName').textContent;
  const priceText = document.getElementById('detailProductPrice').textContent;
  const price = parseFloat(priceText.replace('$', '')); 
  const img = document.getElementById('detailProductImg').src;
  
  const quantityInput = document.getElementById('quantity');
  const quantity = quantityInput ? parseInt(quantityInput.value) : 1;

  if (isNaN(quantity) || quantity < 1) {
    alert("ကျေးဇူးပြု၍ မှန်ကန်သော အရေအတွက်ကို ရိုက်ထည့်ပါ။");
    return;
  }

  let cart = getCart();
  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ name, price, img, quantity });
  }

  saveCart(cart);
  
  // Alert ပြပြီးတာနဲ့ cart.html စာမျက်နှာဆီ အလိုအလျောက် ပို့ပေးမယ်
  alert(`"${name}" (${quantity} ခု) ကို Cart ထဲသို့ ထည့်ပြီးပါပြီ။`);
  window.location.href = 'cart.html'; 
}

// Run functions on load
document.addEventListener('DOMContentLoaded', () => {
  resetBannerTimer();
  loadProductDetailData();
});

// ==========================================================================
// ၄။ ACTIVE CART MANAGEMENT SYSTEM
// ==========================================================================

// Main utility helper to safely grab the current cart array
function getCart() {
  const cart = localStorage.getItem('campStoreCart');
  return cart ? JSON.parse(cart) : [];
}

// Global action to save the updated cart structure
function saveCart(cart) {
  localStorage.setItem('campStoreCart', JSON.stringify(cart));
}

// Logic for adding directly via index.html listing cards (Default Quantity: 1)
function directAddToCart(name, price, img) {
  let cart = getCart();
  
  // Look for an existing element to prevent duplication lines
  const existingItem = cart.find(item => item.name === name);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price: parseFloat(price), img, quantity: 1 });
  }
  
  saveCart(cart);
  alert(`"${name}" has been successfully added to your cart!`);
}

// Logic for handling the productdetail.html dynamic configuration
function handleDetailAddToCart() {
  const name = document.getElementById('detailProductName').textContent;
  // Strip out any trailing currency symbols to ensure parsing accuracy
  const priceText = document.getElementById('detailProductPrice').textContent;
  const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
  const img = document.getElementById('detailProductImg').src;
  
  const quantityInput = document.getElementById('quantity');
  const quantity = quantityInput ? parseInt(quantityInput.value) : 1;

  if (isNaN(quantity) || quantity < 1) {
    alert("Please enter a valid product quantity amount.");
    return;
  }

  let cart = getCart();
  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ name, price, img, quantity });
  }

  saveCart(cart);
  alert(`${quantity}x "${name}" added to cart!`);
}

// Build and display the items saved inside the local store
function displayCartContents() {
  const tableBody = document.getElementById('cartTableBody');
  const emptyMessage = document.getElementById('cartEmptyMessage');
  const cartContent = document.getElementById('cartContent');
  const grandTotalDisplay = document.getElementById('cartGrandTotal');

  // Guard execution block if the current file layout does not contain these elements
  if (!tableBody) return;

  const cart = getCart();

  if (cart.length === 0) {
    cartContent.style.display = 'none';
    emptyMessage.style.display = 'block';
    return;
  }

  cartContent.style.display = 'block';
  emptyMessage.style.display = 'none';
  tableBody.innerHTML = ''; // Fresh render cleanup

  let grandTotal = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    grandTotal += itemTotal;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td><img src="${item.img}" alt="${item.name}"></td>
      <td><strong>${item.name}</strong></td>
      <td>$${item.price.toFixed(2)}</td>
      <td>
        <input type="number" min="1" value="${item.quantity}" 
          style="width:50px; text-align:center;" 
          onchange="updateCartQuantity(${index}, this.value)">
      </td>
      <td>$${itemTotal.toFixed(2)}</td>
      <td>
        <button onclick="removeCartItem(${index})" 
          style="background:#e74c3c; color:white; border:none; padding:5px 10px; border-radius:3px; cursor:pointer;">
          Remove
        </button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  grandTotalDisplay.textContent = `$${grandTotal.toFixed(2)}`;
}

// Inline trigger updates when quantity inputs shift
function updateCartQuantity(index, newQty) {
  let cart = getCart();
  const qty = parseInt(newQty);
  
  if (qty > 0) {
    cart[index].quantity = qty;
    saveCart(cart);
    displayCartContents();
  } else {
    removeCartItem(index);
  }
}

// Target elimination block
function removeCartItem(index) {
  let cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  displayCartContents();
}

// Factory reset cart control
function clearCart() {
  if (confirm("Are you sure you want to empty your shopping cart?")) {
    localStorage.removeItem('campStoreCart');
    displayCartContents();
  }
}

// ==========================================================================
// ၅။ INITIALIZATION WORKLOAD ORCHESTRATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  resetBannerTimer();
  loadProductDetailData();
  displayCartContents(); // Runs automatically if on cart.html page
});