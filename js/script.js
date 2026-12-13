const CHAYE_MENU = [
  {
    id: 'jasmine-green',
    name: 'Signature Jasmine Green Tea',
    category: 'Artisanal Tea',
    teaType: 'green',
    notes: 'FLORAL · SEGAR · RINGAN',
    caffeine: 'Rendah',
    mood: 'Santai',
    price: 28000,
    img: 'assets/teh-hijau.png',
    desc: 'Teh hijau yang ringan, berpadu dengan aroma melati yang lembut. Sentuhan vegetal segar dan akhir rasa floral yang bersih.'
  },
  {
    id: 'classic-black',
    name: 'Classic Black Tea',
    category: 'Artisanal Tea',
    teaType: 'black',
    notes: 'MALT · HANGAT · BERKARAKTER',
    caffeine: 'Tinggi',
    mood: 'Hangat',
    price: 26000,
    img: 'assets/teh-hitam.png',
    desc: 'Karakter lebih kuat dengan aroma yang dalam. Hangat untuk menemani obrolan panjang.'
  },
  {
    id: 'golden-oolong',
    name: 'Golden Oolong',
    category: 'Artisanal Tea',
    teaType: 'oolong',
    notes: 'HARUM · HALUS · FLORAL',
    caffeine: 'Sedang',
    mood: 'Fokus',
    price: 30000,
    img: 'assets/teh-oolong.png',
    desc: 'Perpaduan rasa yang berlapis dan aroma floral. Menarik untuk dijelajahi, teguk demi teguk.'
  },
  {
    id: 'roasted-oolong-milk',
    name: 'Roasted Oolong Milk Tea',
    category: 'Milk Tea',
    teaType: 'oolong',
    notes: 'CREAMY · ROASTED · LEMBUT',
    caffeine: 'Sedang',
    mood: 'Hangat',
    price: 34000,
    img: 'assets/teh-oolong.png',
    desc: 'Daun oolong panggang berpadu susu segar yang lembut dengan aroma karamel alami.'
  },
  {
    id: 'peach-sparkle',
    name: 'Peach Tea Sparkle',
    category: 'Mocktail Tea',
    teaType: 'green',
    notes: 'SPARKLING · SEGAR · FRUITY',
    caffeine: 'Tanpa Kafein',
    mood: 'Semangat',
    price: 36000,
    img: 'assets/teh-hijau.png',
    desc: 'Seduhan buah persik segar dengan soda ringan untuk langkah baru yang menyegarkan.'
  },
  {
    id: 'butter-croissant',
    name: 'Butter Croissant',
    category: 'Pastry',
    teaType: 'pastry',
    notes: 'BUTTERY · RENYAH · PANGGANG',
    caffeine: 'Tanpa Kafein',
    mood: 'Santai',
    price: 24000,
    img: 'assets/teh-hitam.png',
    desc: 'Croissant berlapis mentega hangat yang dipanggang renyah sebagai teman minum teh.'
  }
];

function formatRupiah(num) {
  return 'Rp' + num.toLocaleString('id-ID');
}

function getCart() {
  return JSON.parse(localStorage.getItem('chaye_cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('chaye_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = totalQty > 0 ? ` (${totalQty})` : '';
  });
}

function showToast(msg) {
  let toast = document.getElementById('chaye-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'chaye-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

function addToCart(productId, options = {}) {
  const item = CHAYE_MENU.find(p => p.id === productId);
  if (!item) return;

  const sugar = options.sugar || '25%';
  const ice = options.ice || 'Less Ice';
  const note = options.note || '';
  const qty = options.qty || 1;

  const cart = getCart();
  const existing = cart.find(c => c.id === productId && c.sugar === sugar && c.ice === ice && c.note === note);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      img: item.img,
      sugar,
      ice,
      note,
      qty
    });
  }

  saveCart(cart);
  showToast(`${item.name} ditambahkan ke keranjang!`);
}

function triggerWebNotification(title, body) {
  showToast(`${title} — ${body}`);
  if ('Notification' in window) {
    if (Notification.permission === 'granted') {
      new Notification(title, { body });
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then(perm => {
        if (perm === 'granted') new Notification(title, { body });
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', updateCartBadge);
