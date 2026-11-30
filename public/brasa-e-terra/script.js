const menuItems = [
  {
    id: 1,
    name: "Tutano Assado na Brasa",
    category: "entradas",
    price: 68,
    tag: "Assinatura",
    description: "Osso bovino assado na lenha de laranjeira, gremolata de ervas frescas, flor de sal e pão de fermentação natural tostado.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Crudo de Vieira & Tucupi Negro",
    category: "entradas",
    price: 84,
    tag: "Fresco",
    description: "Vieiras seladas rapidamente no carvão, emulsão de tucupi negro reduzido, óleo de coentro e ovas de mujol.",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Ancho Dry-Aged 45 Dias",
    category: "principais",
    price: 168,
    tag: "Chef Recomenda",
    description: "350g de corte maturado na casa, finalizado na parrilla, acompanhado de demi-glace de jabuticaba e mil-folhas de mandioca.",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Polvo Grelhado & Arroz Caldoso",
    category: "principais",
    price: 154,
    tag: "Mar & Fogo",
    description: "Tentáculo de polvo tostado na brasa, arroz vermelho caldoso com bisque de camarão rosa e aioli de alho negro.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Cacau 75%, Cumbaru & Fumaça",
    category: "sobremesas",
    price: 48,
    tag: "Sobremesa",
    description: "Ganache aerada de chocolate baiano 75%, praliné crocante de castanha de cumbaru e sorvete artesanal de leite defumado.",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Negroni Defumado na Amburana",
    category: "drinks",
    price: 52,
    tag: "Coquetelaria",
    description: "Gin artesanal brasileiro, vermute tinto infusionado com especiarias, Campari e defumação na mesa com lascas de amburana.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80"
  }
];

let favorites = [];
let bag = [];
let currentFilter = "todos";
let selectedTime = "19:00";

const menuGrid = document.getElementById("menuGrid");
const favCountEl = document.getElementById("favCount");
const bagCountEl = document.getElementById("bagCount");
const bagItemsEl = document.getElementById("bagItems");
const bagTotalEl = document.getElementById("bagTotal");

function formatCurrency(val) {
  return val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderMenu() {
  const filtered = menuItems.filter(item => {
    if (currentFilter === "todos") return true;
    if (currentFilter === "favoritos") return favorites.includes(item.id);
    return item.category === currentFilter;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = `<p class="col-span-full text-center text-ash py-12">Nenhum prato encontrado nesta seleção.</p>`;
    return;
  }

  menuGrid.innerHTML = filtered.map(item => {
    const isFav = favorites.includes(item.id);
    return `
      <article class="bg-obsidian border border-white/10 hover:border-gold/40 transition flex flex-col justify-between group">
        <div>
          <div class="relative h-56 overflow-hidden">
            <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <span class="absolute top-3 left-3 bg-obsidian/85 border border-gold/40 text-gold text-[11px] uppercase tracking-widest px-3 py-1">
              ${item.tag}
            </span>
            <button onclick="toggleFavorite(${item.id})" class="absolute top-3 right-3 w-9 h-9 bg-obsidian/85 border border-white/15 flex items-center justify-center text-sm ${isFav ? 'text-gold' : 'text-ash hover:text-ivory'}" title="Favoritar">
              ${isFav ? '★' : '☆'}
            </button>
          </div>
          <div class="p-6">
            <div class="flex items-start justify-between gap-4 mb-3">
              <h3 class="font-serif text-2xl text-ivory">${item.name}</h3>
              <span class="font-serif text-xl text-gold whitespace-nowrap">${formatCurrency(item.price)}</span>
            </div>
            <p class="text-ash text-sm font-light leading-relaxed">${item.description}</p>
          </div>
        </div>
        <div class="px-6 pb-6">
          <button onclick="addToBag(${item.id})" class="w-full border border-white/20 hover:border-gold hover:bg-gold hover:text-obsidian py-2.5 text-xs uppercase tracking-widest transition">
            + Adicionar à Pré-Seleção
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(favId => favId !== id);
  } else {
    favorites.push(id);
  }
  favCountEl.textContent = favorites.length;
  renderMenu();
}

function addToBag(id) {
  const item = menuItems.find(i => i.id === id);
  if (!item) return;
  const existing = bag.find(b => b.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  }
  updateBagUI();
}

function addTastingToBag(harmonized) {
  const tastingId = harmonized ? 902 : 901;
  const name = harmonized ? "Menu Degustação 7 Tempos (Harmonizado)" : "Menu Degustação 7 Tempos";
  const price = harmonized ? 520 : 340;
  const existing = bag.find(b => b.id === tastingId);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.push({ id: tastingId, name, price, qty: 1 });
  }
  updateBagUI();
  openBag();
}

function changeQty(id, delta) {
  const item = bag.find(b => b.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    bag = bag.filter(b => b.id !== id);
  }
  updateBagUI();
}

function updateBagUI() {
  const totalQty = bag.reduce((acc, item) => acc + item.qty, 0);
  const totalVal = bag.reduce((acc, item) => acc + item.price * item.qty, 0);

  bagCountEl.textContent = totalQty;
  bagTotalEl.textContent = formatCurrency(totalVal);
  document.getElementById("sendWhatsAppBtn").disabled = bag.length === 0;

  if (bag.length === 0) {
    bagItemsEl.innerHTML = `<p class="text-ash text-sm font-light py-8 text-center">Sua pré-seleção está vazia. Escolha pratos no cardápio.</p>`;
    return;
  }

  bagItemsEl.innerHTML = bag.map(item => `
    <div class="flex items-center justify-between border-b border-white/10 pb-3">
      <div>
        <p class="font-serif text-lg text-ivory">${item.name}</p>
        <p class="text-xs text-gold">${formatCurrency(item.price * item.qty)}</p>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="changeQty(${item.id}, -1)" class="w-7 h-7 border border-white/20 text-xs hover:border-gold">-</button>
        <span class="text-xs w-5 text-center">${item.qty}</span>
        <button onclick="changeQty(${item.id}, 1)" class="w-7 h-7 border border-white/20 text-xs hover:border-gold">+</button>
      </div>
    </div>
  `).join("");
}

// Filtros
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.remove("bg-gold", "text-obsidian", "border-gold", "font-medium");
      b.classList.add("border-white/15", "text-ash");
    });
    btn.classList.add("bg-gold", "text-obsidian", "border-gold", "font-medium");
    btn.classList.remove("border-white/15", "text-ash");
    currentFilter = btn.dataset.filter;
    renderMenu();
  });
});

// Horários de reserva
document.querySelectorAll(".time-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".time-btn").forEach(b => {
      b.classList.remove("bg-gold", "text-obsidian", "border-gold", "font-medium");
      b.classList.add("border-white/15", "text-ash");
    });
    btn.classList.add("bg-gold", "text-obsidian", "border-gold", "font-medium");
    btn.classList.remove("border-white/15", "text-ash");
    selectedTime = btn.dataset.time;
  });
});

// Formulário de Reserva
document.getElementById("reservationForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("resName").value;
  const date = document.getElementById("resDate").value;
  const guests = document.getElementById("resGuests").value;
  const area = document.getElementById("resArea").value;
  const code = "BT-" + Math.floor(1000 + Math.random() * 9000);

  document.getElementById("confirmationDetails").textContent =
    `${name}, mesa para ${guests} em ${date.split("-").reverse().join("/")} às ${selectedTime} (${area}).`;
  document.getElementById("reservationCode").textContent = code;
  const confirmation = document.getElementById("reservationConfirmation");
  confirmation.classList.remove("hidden");
  confirmation.focus();
});

// Drawer controls
const bagDrawer = document.getElementById("bagDrawer");
function openBag() { bagDrawer.classList.remove("hidden"); }
function closeBag() { bagDrawer.classList.add("hidden"); }

document.getElementById("openBagBtn").addEventListener("click", openBag);
document.getElementById("closeBagBtn").addEventListener("click", closeBag);
document.getElementById("closeBagOverlay").addEventListener("click", closeBag);

// WhatsApp integration
document.getElementById("sendWhatsAppBtn").addEventListener("click", () => {
  if (bag.length === 0) return;
  const lines = bag.map(item => `• ${item.qty}x ${item.name} (${formatCurrency(item.price * item.qty)})`).join("\n");
  const total = formatCurrency(bag.reduce((sum, item) => sum + item.price * item.qty, 0));
  const message = `Brasa & Terra — pré-seleção demonstrativa\n\n${lines}\n\nTotal estimado: ${total}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  if (window.scrollY > 40) {
    nav.classList.add("navbar-scrolled");
  } else {
    nav.classList.remove("navbar-scrolled");
  }
});

// Data mínima no input de reserva
const dateInput = document.getElementById("resDate");
if (dateInput) {
  const today = new Date().toLocaleDateString("sv-SE");
  dateInput.min = today;
  dateInput.value = today;
}

renderMenu();
updateBagUI();
