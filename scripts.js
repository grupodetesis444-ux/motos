// motos.js - catálogo simple con datos embebidos y filtrado

const MOTOS = [
  {
    id: "m1",
    brand: "Ducati",
    model: "Panigale V4",
    type: "sport",
    cc: 1103,
    hp: 214,
    price: 26000,
    img: "assets/motos/panigale.jpg",
    desc: "Deportiva italiana, V4, electrónica de última generación y gran rendimiento en pista."
  },
  {
    id: "m2",
    brand: "BMW",
    model: "R 1250 GS",
    type: "touring",
    cc: 1254,
    hp: 136,
    price: 20500,
    img: "assets/motos/gs1250.jpg",
    desc: "Polivalente de aventura, apta para largos viajes y off-road ligero."
  },
  {
    id: "m3",
    brand: "Harley-Davidson",
    model: "Fat Boy 114",
    type: "cruiser",
    cc: 1868,
    hp: 95,
    price: 21000,
    img: "assets/motos/fatboy.jpg",
    desc: "Cruiser clásica con torque elevado y presencia inconfundible."
  },
  {
    id: "m4",
    brand: "Kawasaki",
    model: "Z H2",
    type: "naked",
    cc: 998,
    hp: 200,
    price: 25000,
    img: "assets/motos/zh2.jpg",
    desc: "Naked con compresor, rendimiento extremo y diseño agresivo."
  },
  {
    id: "m5",
    brand: "Yamaha",
    model: "MT-10",
    type: "naked",
    cc: 998,
    hp: 160,
    price: 15000,
    img: "assets/motos/mt10.jpg",
    desc: "Naked deportiva con chasis ágil y motor derivado de la YZF-R1."
  },
  {
    id: "m6",
    brand: "Aprilia",
    model: "RSV4",
    type: "sport",
    cc: 1099,
    hp: 217,
    price: 24000,
    img: "assets/motos/rsv4.jpg",
    desc: "Superbike de competición con electrónica avanzada."
  }
];

const listEl = document.getElementById('list');
const searchEl = document.getElementById('search');
const filterEl = document.getElementById('filter-type');
const sortEl = document.getElementById('sort');

function render(items){
  listEl.innerHTML = '';
  if (items.length === 0) {
    listEl.innerHTML = '<p style="grid-column:1/-1;color:#6b7280">No se encontraron motos.</p>';
    return;
  }
  items.forEach(m => {
    const div = document.createElement('article');
    div.className = 'card';
    div.innerHTML = `
      <img src="${m.img}" alt="${m.brand} ${m.model}" onerror="this.src='assets/motos/placeholder.jpg'"/>
      <h3>${m.brand} ${m.model}</h3>
      <div class="meta"><span>${m.cc} cc • ${m.hp} CV</span> <span class="price">${m.price.toLocaleString()} €</span></div>
      <p style="color:#6b7280;margin:6px 0 0;font-size:0.95rem">${m.desc}</p>
      <div class="actions">
        <button class="btn primary" data-id="${m.id}">Ver detalle</button>
        <button class="btn ghost" onclick="window.open('#')">Contacto</button>
      </div>
    `;
    listEl.appendChild(div);
  });

  // attach listeners
  document.querySelectorAll('.btn.primary').forEach(b => {
    b.addEventListener('click', () => {
      const id = b.getAttribute('data-id');
      openModal(MOTOS.find(x=>x.id===id));
    });
  });
}

function openModal(moto){
  if(!moto) return;
  document.getElementById('modal-img').src = moto.img;
  document.getElementById('modal-title').textContent = `${moto.brand} ${moto.model}`;
  document.getElementById('modal-desc').textContent = moto.desc;
  document.getElementById('modal-cc').textContent = moto.cc;
  document.getElementById('modal-hp').textContent = moto.hp;
  document.getElementById('modal-price').textContent = moto.price.toLocaleString();
  const modal = document.getElementById('modal');
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
}

document.getElementById('modal-close').addEventListener('click', () => {
  const modal = document.getElementById('modal');
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
});

document.addEventListener('click', (e) => {
  const modal = document.getElementById('modal');
  if (!modal.classList.contains('hidden') && e.target === modal) {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  }
});

function applyFilters(){
  const q = (searchEl.value || '').toLowerCase().trim();
  const type = filterEl.value;
  const sort = sortEl.value;

  let items = MOTOS.filter(m => {
    const text = (m.brand + ' ' + m.model + ' ' + m.desc).toLowerCase();
    return (!q || text.includes(q)) && (!type || m.type === type);
  });

  if (sort === 'price-desc') items.sort((a,b)=>b.price-a.price);
  if (sort === 'price-asc') items.sort((a,b)=>a.price-b.price);
  if (sort === 'cc-desc') items.sort((a,b)=>b.cc-a.cc);

  render(items);
}

searchEl.addEventListener('input', applyFilters);
filterEl.addEventListener('change', applyFilters);
sortEl.addEventListener('change', applyFilters);

// Render inicial
render(MOTOS);