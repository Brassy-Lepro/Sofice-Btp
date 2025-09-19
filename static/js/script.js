https://wa.me/qr/PNMLSANMX2GMG102// Gestion du formulaire de contact
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Merci pour votre message! Nous vous contacterons bientôt.");
  this.reset();
});

// Compteurs animés
function animateCounter() {
  const counters = document.querySelectorAll('.counter');
  const speed = 200;
  
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = Math.ceil(target / speed);
    
    if (count < target) {
      counter.innerText = Math.min(count + increment, target);
      setTimeout(() => animateCounter(counter), 1);
    }
  });
}

// Observer pour lancer l'animation des compteurs quand la section est visible
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter();
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

// Chargement des services depuis l'API
async function loadServices() {
  try {
    const categories = ['construction', 'renovation', 'gros-oeuvre', 'second-oeuvre'];
    const servicesContainer = document.getElementById('services-container');
    
    for (const category of categories) {
      const response = await fetch(`/api/images/${category}`);
      if (!response.ok) continue;
      
      const images = await response.json();
      if (images.length === 0) continue;
      
      // Création de la carte de service
      const card = document.createElement('div');
      card.className = 'card';
      
      // Titre basé sur le nom de la catégorie
      const titleMap = {
        'construction': 'Construction neuve',
        'renovation': 'Rénovation',
        'gros-oeuvre': 'Gros Œuvre',
        'second-oeuvre': 'Second Œuvre'
      };
      
      // Description basée sur la catégorie
      const descriptionMap = {
        'construction': 'Réalisation de bâtiments solides et durables.',
        'renovation': 'Rénovation et réhabilitation de bâtiments existants.',
        'gros-oeuvre': 'Fondations, murs porteurs, charpente, dalle...',
        'second-oeuvre': 'Électricité, plomberie, carrelage, plâtrerie, peinture, chauffage...'
      };
      
      card.innerHTML = `
        <div class="img-container">
          <img src="${images[0]}" alt="${titleMap[category] || category}">
        </div>
        <h3>${titleMap[category] || category}</h3>
        <p>${descriptionMap[category] || 'Découvrez notre expertise.'}</p>
      `;
      
      servicesContainer.appendChild(card);
    }
  } catch (error) {
    console.error('Erreur lors du chargement des services:', error);
    
    // Fallback si l'API ne répond pas
    const servicesContainer = document.getElementById('services-container');
    servicesContainer.innerHTML = `
      <div class="card">
        <div class="img-container">
          <img src="{{url_for('static', filename='img/construction.jpg')}}" alt="Construction">
        </div>
        <h3>Construction neuve</h3>
        <p>Réalisation de bâtiments solides et durables.</p>
      </div>
      <div class="card">
        <div class="img-container">
          <img src="{{url_for('static', filename='img/renovation.jpg')}}" alt="Rénovation">
        </div>
        <h3>Rénovation</h3>
        <p>Rénovation et réhabilitation de bâtiments existants.</p>
      </div>
      <div class="card">
        <div class="img-container">
          <img src="{{url_for('static', filename='img/gros-oeuvre.jpg')}}" alt="Gros Œuvre">
        </div>
        <h3>Gros Œuvre</h3>
        <p>Fondations, murs porteurs, charpente, dalle...</p>
      </div>
      <div class="card">
        <div class="img-container">
          <img src="{{url_for('static', filename='img/second-oeuvre.jpg')}}" alt="Second Œuvre">
        </div>
        <h3>Second Œuvre</h3>
        <p>Électricité, plomberie, carrelage, plâtrerie, peinture, chauffage...</p>
      </div>
    `;
  }
}

// Chargement des images pour l'animation des réalisations
async function loadCarousels() {
  try {
    const categories = ['projet-residentiel', 'projet-commercial', 'travaux-publics'];
    const animationContainer = document.getElementById('animate_one');
    
    for (const category of categories) {
      const response = await fetch(`/api/images/${category}`);
      if (!response.ok) continue;
      
      const images = await response.json();
      if (images.length === 0) continue;
      
      // Création du carrousel
      const carousel = document.createElement('div');
      carousel.className = 'carousel';
      
      // Titre basé sur le nom de la catégorie
      const titleMap = {
        'projet-residentiel': 'Projets Résidentiels',
        'projet-commercial': 'Projets Commerciaux',
        'travaux-publics': 'Travaux Publics'
      };
      
      carousel.innerHTML = `
        <h2>${titleMap[category] || category}</h2>
        <div class="carousel-images" id="${category}-carousel"></div>
        <div class="carousel-nav">
          <button class="prev"><i class="fas fa-chevron-left"></i></button>
          <button class="next"><i class="fas fa-chevron-right"></i></button>
        </div>
      `;
      
      animationContainer.appendChild(carousel);
      
      // Ajout des images au carrousel
      const carouselImages = document.getElementById(`${category}-carousel`);
      images.forEach((img, index) => {
        const imageEl = document.createElement('img');
        imageEl.src = img;
        imageEl.alt = `${titleMap[category] || category} ${index + 1}`;
        if (index === 0) imageEl.classList.add('active');
        carouselImages.appendChild(imageEl);
      });
      
      // Configuration de la navigation du carrousel
      setupCarouselNavigation(category);
    }
  } catch (error) {
    console.error('Erreur lors du chargement des carrousels:', error);
  }
}

// Configuration de la navigation pour les carrousels
function setupCarouselNavigation(category) {
  const carousel = document.getElementById(`${category}-carousel`);
  const images = carousel.querySelectorAll('img');
  const prevBtn = carousel.parentElement.querySelector('.prev');
  const nextBtn = carousel.parentElement.querySelector('.next');
  
  let currentIndex = 0;
  
  function showImage(index) {
    images.forEach(img => img.classList.remove('active'));
    images[index].classList.add('active');
    currentIndex = index;
  }
  
  function nextImage() {
    let newIndex = currentIndex + 1;
    if (newIndex >= images.length) newIndex = 0;
    showImage(newIndex);
  }
  
  function prevImage() {
    let newIndex = currentIndex - 1;
    if (newIndex < 0) newIndex = images.length - 1;
    showImage(newIndex);
  }
  
  // Événements pour les boutons de navigation
  nextBtn.addEventListener('click', nextImage);
  prevBtn.addEventListener('click', prevImage);
  
  // Défilement automatique
  setInterval(nextImage, 5000);
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
  // Observer pour les compteurs
  const aboutSection = document.querySelector('.about');
  if (aboutSection) {
    observer.observe(aboutSection);
  }
  
  // Chargement des services et carrousels
  loadServices();
  loadCarousels();
  
  // Animation de la barre de navigation
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      header.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
      header.style.padding = '15px 20px';
    } else {
      header.style.boxShadow = 'none';
      header.style.padding = '20px';
    }
  });
});
