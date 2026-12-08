/* Vizcacha E-commerce - java.js (sitio de una sola página) */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const bs = n => 'Bs ' + n.toFixed(2).replace('.', ',');
const CAT = {
  tecnologia: 'Tecnología',
  textiles: 'Textiles',
  alimentos: 'Alimentos andinos'
};

/* i = nombre del SVG en img/productos/ (reemplaza el archivo y listo) */
const PRODUCTOS = [
  { id: 1, n: 'Audífonos Bluetooth', c: 'tecnologia', p: 180, i: 'audifonos', d: 'Inalámbricos, 20 h de batería.', f: 1 },
  { id: 2, n: 'Hub USB-C 7 en 1', c: 'tecnologia', p: 250, i: 'hub', d: 'HDMI, USB 3.0 y lector SD.', f: 1 },
  { id: 3, n: 'Hub USB 3.0 de 4 puertos', c: 'tecnologia', p: 85, i: 'hub', d: 'Compacto, para laptop o PC.' },
  { id: 4, n: 'Cable USB-C a USB-C 1 m', c: 'tecnologia', p: 35, i: 'cable', d: 'Carga rápida y datos.' },
  { id: 5, n: 'Cable HDMI 2 m', c: 'tecnologia', p: 50, i: 'hdmi', d: 'Video 4K para TV o monitor.' },
  { id: 6, n: 'Audífonos con cable', c: 'tecnologia', p: 45, i: 'audifonos', d: 'In-ear con micrófono.' },
  { id: 7, n: 'Poncho de alpaca', c: 'textiles', p: 450, i: 'poncho', d: 'Tejido artesanal, talla única.', f: 1 },
  { id: 8, n: 'Chullo de alpaca', c: 'textiles', p: 90, i: 'chullo', d: 'Con orejeras y diseño andino.' },
  { id: 9, n: 'Aguayo multicolor', c: 'textiles', p: 140, i: 'aguayo', d: 'Manta de 1 x 1 m.' },
  { id: 10, n: 'Chalina de alpaca', c: 'textiles', p: 120, i: 'chalina', d: 'Suave y liviana.' },
  { id: 11, n: 'Quinua real 1 kg', c: 'alimentos', p: 28, i: 'quinua', d: 'Del Salar de Uyuni.', f: 1 },
  { id: 12, n: 'Café de Yungas 500 g', c: 'alimentos', p: 65, i: 'cafe', d: 'Tostado medio, grano entero.' },
  { id: 13, n: 'Chocolate orgánico', c: 'alimentos', p: 25, i: 'chocolate', d: 'Cacao del Beni, 70 %.' },
  { id: 14, n: 'Miel de abeja 500 g', c: 'alimentos', p: 40, i: 'miel', d: 'Miel pura de valle.' }
];

const ico = p => `<img src="img/productos/${p.i}.png" alt="${p.n}" loading="lazy">`;

let carrito = {};
try {
  carrito = JSON.parse(localStorage.getItem('vz_carrito')) || {};
} catch (e) {}
Object.keys(carrito).forEach(id => {
  if (!PRODUCTOS.some(p => p.id == id)) delete carrito[id];
});

const tarjeta = p => `<article class="card reveal"><div class="thumb" data-c="${p.c}">${ico(p)}</div><div class="cuerpo"><small>${CAT[p.c]}</small><h3>${p.n}</h3><p>${p.d}</p><div class="fila"><strong>${bs(p.p)}</strong><button class="btn" data-add="${p.id}">Agregar</button></div></div></article>`;

function aviso(t) {
  const a = $('#aviso');
  a.textContent = t;
  a.classList.add('ver');
  clearTimeout(aviso.t);
  aviso.t = setTimeout(() => a.classList.remove('ver'), 1800);
}

function pintarCarrito() {
  let total = 0,
    cant = 0,
    msg = 'Hola Vizcacha, quiero comprar: ';
  const ids = Object.keys(carrito);
  $('#lista-carrito').innerHTML = ids.length
    ? ids.map(id => {
        const p = PRODUCTOS.find(x => x.id == id),
          q = carrito[id];
        total += p.p * q;
        cant += q;
        msg += `${q} x ${p.n}; `;
        return `<li><span class="mini">${ico(p)}</span><span>${p.n}<br><small>${bs(p.p)}</small></span><span class="qty"><button data-menos="${id}">−</button> ${q} <button data-mas="${id}">+</button></span></li>`;
      }).join('')
    : '<li>Tu carrito está vacío. Agrega un producto para empezar.</li>';
  $('#total').textContent = bs(total);
  $('#cuenta').textContent = cant;
  $('#pedir').href = 'https://wa.me/59170000000?text=' + encodeURIComponent(msg + 'Total: ' + bs(total));
  try {
    localStorage.setItem('vz_carrito', JSON.stringify(carrito));
  } catch (e) {}
}

function cambiar(id, d) {
  carrito[id] = (carrito[id] || 0) + d;
  if (carrito[id] <= 0) delete carrito[id];
  pintarCarrito();
  const c = $('#cuenta');
  c.classList.remove('pop');
  void c.offsetWidth;
  c.classList.add('pop');
}

/* Productos y tabla */
$$('[data-cat]').forEach(c => {
  c.innerHTML = PRODUCTOS.filter(p => p.c === c.dataset.cat).map(tarjeta).join('');
});
const dest = $('#destacados-grid');
if (dest) dest.innerHTML = PRODUCTOS.filter(p => p.f).map(tarjeta).join('');
$('#tabla-productos tbody').innerHTML = PRODUCTOS.map(p => `<tr><td><span class="mini">${ico(p)}</span> ${p.n}</td><td>${CAT[p.c]}</td><td class="num">${bs(p.p)}</td><td><button class="btn" data-add="${p.id}">Agregar</button></td></tr>`).join('');

/* Carrito y visor de imágenes */
document.body.insertAdjacentHTML('beforeend', `<aside id="carrito" aria-label="Carrito"><h2>Tu carrito</h2><ul id="lista-carrito"></ul><div class="total"><span>Total</span><span id="total"></span></div><a id="pedir" class="btn grande" target="_blank" rel="noopener">Pedir por WhatsApp</a><button class="btn" id="cerrar" style="margin-top:.6rem">Seguir comprando</button></aside><div id="aviso" role="status"></div><div id="visor"><img alt=""></div>`);
pintarCarrito();

const btn = $('.menu-btn'),
  nav = $('#menu');
const cerrarMenu = () => {
  nav.classList.remove('open');
  btn.classList.remove('activo');
  btn.setAttribute('aria-expanded', false);
};

document.addEventListener('click', e => {
  const t = e.target;
  if (t.dataset.add) {
    cambiar(+t.dataset.add, 1);
    aviso('Agregado al carrito');
  }
  if (t.dataset.mas) cambiar(+t.dataset.mas, 1);
  if (t.dataset.menos) cambiar(+t.dataset.menos, -1);
  if (t.closest('.btn-carrito')) $('#carrito').classList.add('abierto');
  if (t.id === 'cerrar') $('#carrito').classList.remove('abierto');
  if (t.matches('[data-zoom]')) {
    $('#visor img').src = t.src;
    $('#visor img').alt = t.alt;
    $('#visor').classList.add('abierto');
  } else if (t.closest('#visor')) {
    $('#visor').classList.remove('abierto');
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    $('#visor').classList.remove('abierto');
    $('#carrito').classList.remove('abierto');
    cerrarMenu();
  }
});

/* Menú hamburguesa y submenús */
btn.addEventListener('click', () => {
  const a = nav.classList.toggle('open');
  btn.classList.toggle('activo', a);
  btn.setAttribute('aria-expanded', a);
});

$$('.tiene-sub>a').forEach(a => a.addEventListener('click', e => {
  if (innerWidth <= 820 && !a.parentElement.classList.contains('open')) {
    e.preventDefault();
    $$('.tiene-sub.open').forEach(x => x.classList.remove('open'));
    a.parentElement.classList.add('open');
  } else if (innerWidth <= 820) {
    cerrarMenu();
  }
}));

$$('.sub a,nav>ul>li:not(.tiene-sub)>a').forEach(a => a.addEventListener('click', () => {
  $$('.tiene-sub.open').forEach(x => x.classList.remove('open'));
  cerrarMenu();
}));

/* Enlace activo según la sección visible */
const grupos = {
  inicio: '#inicio',
  categorias: '#inicio',
  destacados: '#inicio',
  historia: '#inicio',
  productos: '#productos',
  buscador: '#productos',
  tecnologia: '#productos',
  textiles: '#productos',
  alimentos: '#productos',
  precios: '#productos',
  nosotros: '#nosotros',
  quienes: '#nosotros',
  envios: '#nosotros',
  valores: '#nosotros',
  contacto: '#contacto',
  formulario: '#contacto',
  ubicacion: '#contacto',
  faq: '#contacto'
};

const spy = new IntersectionObserver(es => es.forEach(x => {
  if (!x.isIntersecting) return;
  const h = grupos[x.target.id];
  $$('nav>ul>li>a').forEach(a => a.classList.toggle('activo', a.getAttribute('href') === h));
}), { rootMargin: '-40% 0px -55% 0px' });

Object.keys(grupos).forEach(id => {
  const s = document.getElementById(id);
  if (s) spy.observe(s);
});

/* Buscador */
const bus = $('#buscar');
bus.addEventListener('input', () => {
  const q = bus.value.toLowerCase();
  $$('[data-cat] .card').forEach(c => {
    c.style.display = c.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
  $$('#tabla-productos tbody tr').forEach(r => {
    r.style.display = r.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
});

/* Formulario de contacto */
const f = $('#form-contacto');
f.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  const v = (id, cond, m) => {
    const er = $('#e-' + id);
    er.textContent = cond ? '' : m;
    if (!cond) {
      ok = false;
      const i = er.previousElementSibling;
      i.classList.remove('shake');
      void i.offsetWidth;
      i.classList.add('shake');
    }
  };
  v('nombre', f.nombre.value.trim().length >= 3, 'Escribe tu nombre completo.');
  v('correo', /^\S+@\S+\.\S+$/.test(f.correo.value), 'Escribe un correo válido.');
  v('mensaje', f.mensaje.value.trim().length >= 10, 'Cuéntanos un poco más (mínimo 10 letras).');
  if (ok) {
    f.reset();
    $('#ok-form').hidden = false;
  }
});

/* Animaciones: aparición escalonada y contadores */
$$('.grid,.dos,.stats').forEach(g => [...g.children].forEach((c, i) => c.style.setProperty('--d', (i % 6) * 90 + 'ms')));

const io = new IntersectionObserver(es => es.forEach(x => {
  if (!x.isIntersecting) return;
  const el = x.target;
  el.classList.add('visible');
  setTimeout(() => el.style.removeProperty('--d'), 1200);
  if (el.dataset.count) {
    const m = +el.dataset.count,
      t0 = performance.now(),
      dur = 1200;
    const paso = n => {
      const k = Math.min((n - t0) / dur, 1),
        e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(m * e) + (el.dataset.suf || '');
      if (k < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }
  io.unobserve(el);
}), { threshold: .15 });

$$('.reveal,[data-count]').forEach(el => io.observe(el));