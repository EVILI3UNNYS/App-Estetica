const DB_NAME = 'ESTETICA_DATABASE_V32';
let data = JSON.parse(localStorage.getItem(DB_NAME)) || { ventas: [], stock: [], clientas: [], historico: [] };

function navegar(v, el) {
    document.querySelectorAll('.view').forEach(x => x.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(x => x.classList.remove('active'));
    document.getElementById('view-' + v).classList.add('active');
    el.classList.add('active');
    if(v === 'inventario') renderStock();
    if(v === 'clientas') renderClientas();
    if(v === 'metricas') renderHistorial();
}

function cobrar(s, i) {
    const p = prompt(`Precio para ${s}:`);
    if (p && !isNaN(p)) {
        data.ventas.unshift({ s, i, p: parseFloat(p), h: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) });
        save(); renderCaja();
    }
}

function renderCaja() {
    const l = document.getElementById('lista-ventas');
    let t = 0; l.innerHTML = '';
    data.ventas.forEach(v => {
        t += v.p;
        l.innerHTML += `<div class="item-row"><span>${v.h} - ${v.i} ${v.s}</span><strong>$${v.p.toFixed(2)}</strong></div>`;
    });
    document.getElementById('total-hoy').innerText = `$${t.toFixed(2)}`;
}

function cerrarCaja() {
    if (data.ventas.length === 0) return;
    if (confirm("¿Cerrar caja?")) {
        const total = data.ventas.reduce((a, b) => a + b.p, 0);
        data.historico.unshift({ f: new Date().toLocaleDateString(), t: total });
        data.ventas = []; save(); renderCaja();
    }
}

function agregarInventario() {
    const n = document.getElementById('inv-nombre').value;
    const c = document.getElementById('inv-cantidad').value;
    if (n && c) { data.stock.unshift({ n, c: parseInt(c) }); save(); renderStock(); }
}

function ajustarStock(i, d) {
    data.stock[i].c += d;
    if (data.stock[i].c < 0) data.stock[i].c = 0;
    save(); filterStock();
}

function filterStock() {
    const q = document.getElementById('search-stock').value.toLowerCase();
    const l = document.getElementById('lista-inventario'); l.innerHTML = '';
    data.stock.forEach((p, i) => {
        if (p.n.toLowerCase().includes(q)) {
            l.innerHTML += `<div class="item-row"><span>${p.n}</span><div class="stock-controls"><button class="btn-qty" onclick="ajustarStock(${i},-1)">-</button><b>${p.c}</b><button class="btn-qty" onclick="ajustarStock(${i},1)">+</button></div></div>`;
        }
    });
}

function renderStock() { filterStock(); }

function guardarClienta() {
    const n = document.getElementById('cli-nombre').value;
    const nt = document.getElementById('cli-notas').value;
    if (n) { data.clientas.unshift({ n, nt, f: new Date().toLocaleDateString() }); save(); renderClientas(); }
}

function renderClientas() {
    const l = document.getElementById('lista-clientas'); l.innerHTML = '';
    data.clientas.forEach(c => { l.innerHTML += `<div class="card"><strong>${c.n}</strong><p>${c.nt}</p></div>`; });
}

function renderHistorial() {
    const l = document.getElementById('registro-historico'); l.innerHTML = '';
    data.historico.forEach(h => { l.innerHTML += `<div class="card"><b>${h.f}</b>: $${h.t.toFixed(2)}</div>`; });
}

function save() { localStorage.setItem(DB_NAME, JSON.stringify(data)); }
renderCaja();