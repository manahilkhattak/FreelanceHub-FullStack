let all_services = [];

async function load_services() {
    const res = await fetch('http://localhost:5000/api/services');
    all_services = await res.json();
    render_services(all_services);
}

function render_services(services) {
    const grid = document.getElementById('services_grid');
    grid.innerHTML = '';
    services.forEach(s => {
        grid.innerHTML += `
        <div class="service_card" onclick="open_modal(${s.id})">
            <h3>${s.title}</h3>
            <p>${s.description}</p>
            <div class="card_footer">
                <span class="price">Rs${s.price}</span>
                <span class="rating"> Rating: ${s.rating}</span>
            </div>
            <div class="card_buttons">
                <button class="btn_save" onclick="event.stopPropagation(); save_service(${s.id})">Save</button>
                <button class="btn_hire" onclick="event.stopPropagation(); hire_service(${s.id})">Hire</button>
            </div>
        </div>`;
    });
}

function apply_filters() {
    const search = document.getElementById('search_input').value.toLowerCase();
    const category = document.getElementById('category_filter').value;
    const sort = document.getElementById('sort_filter').value;

    let filtered = all_services.filter(s => {
        const search_ok = s.title.toLowerCase().includes(search);
        const category_ok = category === 'all' || s.category === category;
        return search_ok && category_ok;
    });

    if(sort === 'price_low') filtered.sort((a,b) => a.price - b.price);
    if(sort === 'price_high') filtered.sort((a,b) => b.price - a.price);
    if(sort === 'rating') filtered.sort((a,b) => b.rating - a.rating);

    render_services(filtered);
}

async function save_service(id) {
    const res = await fetch('http://localhost:5000/api/save', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({service_id: id})
    });
    const data = await res.json();
    alert(data.message);
}

async function hire_service(id) {
    const res = await fetch('http://localhost:5000/api/hire', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({service_id: id})
    });
    const data = await res.json();
    alert(data.message);
}

async function load_dashboard() {
    const saved_res = await fetch('http://localhost:5000/api/saved');
    const saved = await saved_res.json();
    const hired_res = await fetch('http://localhost:5000/api/hired');
    const hired = await hired_res.json();

    const saved_list = document.getElementById('saved_list');
    const hired_list = document.getElementById('hired_list');

    saved_list.innerHTML = saved.length === 0 ? '<p>No saved services</p>' :
        saved.map(s => `<div class="dashboard_item"><strong>${s.title}</strong><p>Rs${s.price}</p></div>`).join('');

    hired_list.innerHTML = hired.length === 0 ? '<p>No hired services</p>' :
        hired.map(s => `<div class="dashboard_item"><strong>${s.title}</strong><p>Rs${s.price}</p></div>`).join('');
}

async function open_modal(id) {
    const res = await fetch(`http://localhost:5000/api/services/${id}`);
    const s = await res.json();
    document.getElementById('modal_body').innerHTML = `
        <h2>${s.title}</h2>
        <p style="margin:10px 0">${s.description}</p>
        <p>Category: ${s.category}</p>
        <p>Price: Rs${s.price}</p>
        <p>Rating: ${s.rating}</p>
        <div class="card_buttons" style="margin-top:15px">
            <button class="btn_save" onclick="save_service(${s.id})">Save</button>
            <button class="btn_hire" onclick="hire_service(${s.id})">Hire</button>
        </div>`;
    document.getElementById('modal').classList.remove('hidden');
}

function close_modal() {
    document.getElementById('modal').classList.add('hidden');
}

function show_page(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
    document.getElementById('page_' + page).classList.remove('hidden');
    if(page === 'services') load_services();
    if(page === 'dashboard') load_dashboard();
}

show_page('home');