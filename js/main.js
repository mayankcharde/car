import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// Scene Setup
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x000000, 0.02);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(4, 2, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0; // Slightly lower for bloom contrast
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Post-Processing (Bloom)
const renderScene = new RenderPass(scene, camera);

const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 0.4, 0.85);
bloomPass.threshold = 0.2; // Glow triggers on brighter pixels
bloomPass.strength = 0.8; // Intensity of glow
bloomPass.radius = 0.5; // Spread of glow

const outputPass = new OutputPass();

const composer = new EffectComposer(renderer);
composer.addPass(renderScene);
composer.addPass(bloomPass);
composer.addPass(outputPass);

// Studio Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // Lower ambient for better contrast
scene.add(ambientLight);

const mainSpot = new THREE.SpotLight(0xffffff, 200);
mainSpot.position.set(15, 15, 15);
mainSpot.angle = 0.3;
mainSpot.penumbra = 0.5;
mainSpot.castShadow = true;
scene.add(mainSpot);

const fillLight = new THREE.PointLight(0xebf4ff, 20, 20);
fillLight.position.set(-10, 5, 10);
scene.add(fillLight);

const rimLight = new THREE.SpotLight(0x00d2ff, 50); // Blue rim light
rimLight.position.set(0, 5, -10);
rimLight.lookAt(0, 0, 0);
scene.add(rimLight);

// Floor with Reflection
const floorGeometry = new THREE.PlaneGeometry(100, 100);
const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x050505,
    roughness: 0.1,
    metalness: 0.8,
});
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.01;
floor.receiveShadow = true;
scene.add(floor);

// Particles System
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 700;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 40; // Spread
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,
    color: 0x00d2ff,
    transparent: true,
    opacity: 0.8,
});
const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Concept SUV Model Group
const group = new THREE.Group();

// Premium Materials - Hyper Realistic
const paintMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.7,
    roughness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    sheen: 0.5,
    sheenColor: 0xffffff,
    envMapIntensity: 1.5
});

const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x050505,
    metalness: 0.9,
    roughness: 0.0,
    transmission: 0.1,
    transparent: true,
    opacity: 0.9
});

const trimMaterial = new THREE.MeshStandardMaterial({
    color: 0x050505,
    roughness: 0.3,
    metalness: 0.8
});

const chromeMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.0,
    metalness: 1.0
});

const tailLightMat = new THREE.MeshStandardMaterial({
    color: 0xff0000,
    emissive: 0xff0000,
    emissiveIntensity: 3 // Higher for bloom
});

// Headlight Material - Pure White LED
const lightMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 10 // High intensity for bloom
});

// Body (Smoother Geometry)
const bodyGeo = new THREE.BoxGeometry(2.2, 0.75, 4.8);
const body = new THREE.Mesh(bodyGeo, paintMaterial);
body.position.y = 0.75;
body.castShadow = true;
group.add(body);

// Roof (Coupe Style - Refined)
const roofGeo = new THREE.CylinderGeometry(0.9, 1.25, 2.6, 4);
const roof = new THREE.Mesh(roofGeo, paintMaterial);
roof.rotation.y = Math.PI / 4;
roof.rotation.x = Math.PI / 2;
roof.scale.set(1, 1, 0.78);
roof.position.y = 1.42;
roof.position.z = -0.3;
roof.castShadow = true;
group.add(roof);

// Windows
const windowGeo = new THREE.BoxGeometry(1.65, 0.53, 2.35);
const windowMesh = new THREE.Mesh(windowGeo, glassMaterial);
windowMesh.position.y = 1.42;
windowMesh.position.z = -0.3;
group.add(windowMesh);

// Side Mirrors (Detailed)
const mirrorGroup = new THREE.Group();
const mirrorStemGeo = new THREE.BoxGeometry(0.1, 0.05, 0.1);
const mirrorHeadGeo = new THREE.BoxGeometry(0.35, 0.2, 0.15);

const leftStem = new THREE.Mesh(mirrorStemGeo, trimMaterial);
leftStem.position.set(1.15, 1.05, 0.6);
const leftHead = new THREE.Mesh(mirrorHeadGeo, paintMaterial);
leftHead.position.set(1.3, 1.15, 0.6);

const rightStem = new THREE.Mesh(mirrorStemGeo, trimMaterial);
rightStem.position.set(-1.15, 1.05, 0.6);
const rightHead = new THREE.Mesh(mirrorHeadGeo, paintMaterial);
rightHead.position.set(-1.3, 1.15, 0.6);

mirrorGroup.add(leftStem, leftHead, rightStem, rightHead);
group.add(mirrorGroup);

// Front Grille (Detailed Panamericana)
const grilleGeo = new THREE.BoxGeometry(1.8, 0.45, 0.1);
const grille = new THREE.Mesh(grilleGeo, trimMaterial);
grille.position.set(0, 0.8, 2.41);
group.add(grille);

// Mercedes Star (Simplified)
const starGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.02, 32);
const star = new THREE.Mesh(starGeo, chromeMaterial);
star.rotation.x = Math.PI / 2;
star.position.set(0, 0.8, 2.47);
group.add(star);

// Headlights (Detailed LED Cluster)
const lightHousingGeo = new THREE.BoxGeometry(0.65, 0.15, 0.1);
const lightHousingMat = new THREE.MeshStandardMaterial({ color: 0x111111 });

// Left Light
const leftLightGroup = new THREE.Group();
leftLightGroup.position.set(0.8, 0.95, 2.35);
leftLightGroup.rotation.y = 0.3;
const leftHousing = new THREE.Mesh(lightHousingGeo, lightHousingMat);
const leftLED = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.05, 0.05), lightMat);
leftLED.position.z = 0.03;
leftLightGroup.add(leftHousing, leftLED);
group.add(leftLightGroup);

// Right Light
const rightLightGroup = new THREE.Group();
rightLightGroup.position.set(-0.8, 0.95, 2.35);
rightLightGroup.rotation.y = -0.3;
const rightHousing = new THREE.Mesh(lightHousingGeo, lightHousingMat);
const rightLED = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.05, 0.05), lightMat);
rightLED.position.z = 0.03;
rightLightGroup.add(rightHousing, rightLED);
group.add(rightLightGroup);

// Tail Lights (Sleek Strip)
const tailGeo = new THREE.BoxGeometry(0.6, 0.12, 0.1);
const leftTail = new THREE.Mesh(tailGeo, tailLightMat);
leftTail.position.set(0.8, 0.95, -2.4);
group.add(leftTail);

const rightTail = new THREE.Mesh(tailGeo, tailLightMat);
rightTail.position.set(-0.8, 0.95, -2.4);
group.add(rightTail);

// Wheels (Large, Sporty, Multi-spoke illusion)
const wheelGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.35, 32);
const wheelMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.2 });
const rimGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.36, 16);
const rimMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 0.9, roughness: 0.1 });
const spokeGeo = new THREE.BoxGeometry(0.7, 0.05, 0.37); // Spokes

const wheels = [];
const wheelPositions = [
    [-1.15, 0.52, 1.6], [1.15, 0.52, 1.6],
    [-1.15, 0.52, -1.6], [1.15, 0.52, -1.6]
];

wheelPositions.forEach(pos => {
    const wheelGroup = new THREE.Group();

    const tire = new THREE.Mesh(wheelGeo, wheelMat);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    wheelGroup.add(tire);

    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.z = Math.PI / 2;
    wheelGroup.add(rim);

    // Add spokes
    const spoke1 = new THREE.Mesh(spokeGeo, rimMat);
    spoke1.rotation.z = Math.PI / 2;
    wheelGroup.add(spoke1);

    const spoke2 = new THREE.Mesh(spokeGeo, rimMat);
    spoke2.rotation.z = Math.PI / 2;
    spoke2.rotation.x = Math.PI / 2;
    wheelGroup.add(spoke2);

    wheelGroup.position.set(...pos);
    group.add(wheelGroup);
    wheels.push(wheelGroup);
});

scene.add(group);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableZoom = false;
controls.enableDamping = true;
controls.dampingFactor = 0.05;
gsap.registerPlugin(ScrollTrigger);

// Realistic Headlight Blinking (Unlock/Lock style)
const blinkTimeline = gsap.timeline({ repeat: -1, repeatDelay: 4 });
blinkTimeline
    .to(lightMat, { emissiveIntensity: 0, duration: 0.1 }) // Off
    .to(lightMat, { emissiveIntensity: 15, duration: 0.15 }) // Flash Bright
    .to(lightMat, { emissiveIntensity: 0, duration: 0.1 }) // Off
    .to(lightMat, { emissiveIntensity: 15, duration: 0.15 }) // Flash Bright
    .to(lightMat, { emissiveIntensity: 10, duration: 0.5 }); // Back to On

// Hero Text Animation
gsap.from(".hero-title", {
    duration: 1.5,
    y: 100,
    opacity: 0,
    ease: "power4.out",
    delay: 0.5
});

gsap.from(".hero-subtitle", {
    duration: 1.5,
    y: 50,
    opacity: 0,
    ease: "power4.out",
    delay: 0.8
});

gsap.from(".hero-buttons", {
    duration: 1.5,
    y: 50,
    opacity: 0,
    ease: "power4.out",
    delay: 1
});

// Feature Cards Animation
gsap.from(".feature-card", {
    scrollTrigger: {
        trigger: ".features",
        start: "top 80%",
    },
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});

// Scroll Interaction (Movement & Wheel Rotation)
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const scrollFraction = scrollY / maxScroll;

    // Move Car Forward (Z-axis)
    const targetZ = scrollFraction * 6; // Move closer

    gsap.to(group.position, {
        z: targetZ,
        duration: 0.5,
        ease: "power1.out"
    });

    // Rotate Wheels
    const wheelRotation = scrollFraction * Math.PI * 12;
    wheels.forEach(wheel => {
        gsap.to(wheel.rotation, {
            x: wheelRotation,
            duration: 0.5
        });
    });
});


// Resize Handler
function adjustModelForMobile() {
    if (window.innerWidth < 768) {
        group.scale.set(0.6, 0.6, 0.6);
        group.position.y = -0.2; // Adjust height to keep it grounded
    } else {
        group.scale.set(1, 1, 1);
        group.position.y = 0;
    }
}

// Initial call
adjustModelForMobile();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
    adjustModelForMobile();
    adjustModelForMobile();
});

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navContainer = document.querySelector('.nav-container');

    if (menuToggle && navContainer) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('is-active');
            navContainer.classList.toggle('active');
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('is-active');
                navContainer.classList.remove('active');
            });
        });
    }
});

// Hide scroll indicator on scroll
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    });
}

// Particle mouse interaction
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
});

// Smooth particle movement towards mouse
function updateParticles() {
    const positions = particlesGeometry.attributes.position.array;
    for (let i = 0; i < particlesCount; i++) {
        const i3 = i * 3;
        const targetX = positions[i3] + mouseX * 0.5;
        const targetY = positions[i3 + 1] + mouseY * 0.5;

        positions[i3] += (targetX - positions[i3]) * 0.02;
        positions[i3 + 1] += (targetY - positions[i3 + 1]) * 0.02;
    }
    particlesGeometry.attributes.position.needsUpdate = true;
}

// Animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    // Floating Camera Effect
    camera.position.y = 2 + Math.sin(time * 0.5) * 0.1;

    // Update particles
    updateParticles();

    // Rotate particles slowly
    particlesMesh.rotation.y = time * 0.05;

    controls.update();
    // renderer.render(scene, camera); // Replaced by composer
    composer.render();
}

animate();
