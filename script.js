// ==========================================
// 1. MOTOR 3D: VÓRTICE DE CRISTAL
// ==========================================
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('vortex-canvas'), antialias: true, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

const particlesGeo = new THREE.BufferGeometry();
const particlesCount = 6000;
const posArray = new Float32Array(particlesCount * 3);

for(let i=0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 80;
}
particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const material = new THREE.PointsMaterial({
    size: 0.05,
    color: 0x00f2ff,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeo, material);
scene.add(particlesMesh);

camera.position.z = 20;

let mouseX = 0;
let mouseY = 0;
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate() {
    requestAnimationFrame(animate);
    
    // As partículas reagem suavemente ao mouse
    particlesMesh.rotation.y += 0.001;
    particlesMesh.rotation.x += (mouseY * 0.00001);
    particlesMesh.rotation.y += (mouseX * 0.00001);
    
    // Efeito de pulsação baseado no tempo
    const time = Date.now() * 0.001;
    particlesMesh.scale.set(1 + Math.sin(time) * 0.05, 1 + Math.sin(time) * 0.05, 1);
    
    renderer.render(scene, camera);
}
animate();

// ==========================================
// 2. DATA & RENDER (ESTOQUE AMPLIADO)
// ==========================================
const CARS = [
    { id: 1, category: 'hypercar', name: "Koenigsegg Jesko", price: "R$ 18.500.000", hp: "1600hp", img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800" },
    { id: 2, category: 'hypercar', name: "Pagani Huayra R", price: "R$ 15.200.000", hp: "850hp", img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=800" },
    { id: 3, category: 'suv', name: "Rolls-Royce Cullinan", price: "R$ 7.800.000", hp: "563hp", img: "https://images.unsplash.com/photo-1631215333159-8664684b069d?auto=format&fit=crop&w=800" },
    { id: 4, category: 'hypercar', name: "Ferrari Daytona SP3", price: "R$ 12.000.000", hp: "840hp", img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800" },
    { id: 5, category: 'suv', name: "Lamborghini Urus S", price: "R$ 3.900.000", hp: "666hp", img: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=800" },
    { id: 6, category: 'hypercar', name: "Rimac Nevera", price: "R$ 11.500.000", hp: "1914hp", img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800" }
];

const display = document.getElementById('car-display');
const modal = document.getElementById('modal-overlay');

function renderCars(filter = 'all') {
    display.innerHTML = '';
    const filtered = filter === 'all' ? CARS : CARS.filter(c => c.category === filter);
    
    filtered.forEach(car => {
        display.innerHTML += `
            <div class="car-card" onclick="openCar(${car.id})">
                <img src="${car.img}" alt="${car.name}">
                <div class="car-info">
                    <p style="letter-spacing: 3px; font-size: 0.6rem; color: #555;">PLATINUM COLLECTION</p>
                    <h3>${car.name}</h3>
                    <p class="price">${car.price}</p>
                    <div style="display: flex; gap: 15px; margin-top: 15px; color: #888; font-size: 0.8rem;">
                        <span><i class="fas fa-bolt"></i> ${car.hp}</span>
                        <span><i class="fas fa-shield-alt"></i> CERTIFIED</span>
                    </div>
                </div>
            </div>
        `;
    });
}

function openCar(id) {
    const car = CARS.find(c => c.id === id);
    const content = document.getElementById('modal-content');
    content.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 50px;">
            <img src="${car.img}" style="width: 100%; border: 1px solid #333;">
            <div>
                <h1 style="font-family: 'Syncopate'; font-size: 3rem;">${car.name}</h1>
                <p style="color: var(--accent); margin-bottom: 30px;">ID: #BRC-00${car.id}</p>
                <p style="font-size: 1.1rem; line-height: 1.8; color: #aaa;">Veículo de procedência garantida. Único dono, revisões em concessionária autorizada e garantia de fábrica estendida para o mercado brasileiro.</p>
                <div style="margin-top: 40px; border-top: 1px solid #222; padding-top: 20px;">
                    <h2 style="font-size: 2.5rem;">${car.price}</h2>
                    <button class="btn-contact" style="width: 100%; margin-top: 20px; padding: 20px; border: 1px solid var(--accent); background: transparent; color: #fff; cursor: pointer;">INICIAR NEGOCIAÇÃO PRIVADA</button>
                </div>
            </div>
        </div>
    `;
    modal.style.display = 'block';
}

document.querySelector('.close-modal').onclick = () => modal.style.display = 'none';

// Filtros
document.querySelectorAll('.filter-controls button').forEach(btn => {
    btn.onclick = () => {
        document.querySelector('.filter-controls button.active').classList.remove('active');
        btn.classList.add('active');
        renderCars(btn.dataset.filter);
    };
});

// Init
renderCars();

// Window Resize Fix
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});