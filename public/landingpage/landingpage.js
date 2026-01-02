 // 3D Animation with Three.js
    let scene, camera, renderer, particles;
    
    function initThreeJS() {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(window.devicePixelRatio);
      document.getElementById('canvas-container').appendChild(renderer.domElement);
      
      // Create particles
      const particlesGeometry = new THREE.BufferGeometry();
      const particleCount = 1500;
      
      const posArray = new Float32Array(particleCount * 3);
      for(let i = 0; i < particleCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 15;
      }
      
      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      
      const particlesMaterial = new THREE.PointsMaterial({
        size: 0.05,
        color: 0xffffff, // Changed to white
        transparent: true,
        opacity: 0.8
      });
      
      particles = new THREE.Points(particlesGeometry, particlesMaterial);
      scene.add(particles);
      
      camera.position.z = 5;
      
      animate();
      
      window.addEventListener('resize', onWindowResize);
    }
    
    function onWindowResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    function animate() {
      requestAnimationFrame(animate);
      
      particles.rotation.x += 0.0002;
      particles.rotation.y += 0.0005;
      
      renderer.render(scene, camera);
    }
    
    // Scroll Animation
    function initScrollAnimation() {
      const controller = new ScrollMagic.Controller();
      
      // Animate destination cards
      document.querySelectorAll('.destination-card').forEach((card, index) => {
        new ScrollMagic.Scene({
          triggerElement: card,
          triggerHook: 0.85,
          reverse: false
        })
        .setClassToggle(card, 'active')
        .addTo(controller);
      });
      
      // Animate features
      document.querySelectorAll('.feature').forEach((feature, index) => {
        new ScrollMagic.Scene({
          triggerElement: feature,
          triggerHook: 0.85,
          reverse: false
        })
        .setClassToggle(feature, 'active')
        .addTo(controller);
      });
      
      // Animate testimonials
      document.querySelectorAll('.testimonial').forEach((testimonial, index) => {
        new ScrollMagic.Scene({
          triggerElement: testimonial,
          triggerHook: 0.85,
          reverse: false
        })
        .setClassToggle(testimonial, 'active')
        .addTo(controller);
      });
    }
    
    // Simplified navigation - removed most of the menu functionality
    
    // Scroll to element helper
    function scrollToElement(selector) {
      const element = document.querySelector(selector);
      if (element) {
        window.scrollTo({
          top: element.offsetTop,
          behavior: 'smooth'
        });
      }
    }
    
    // document.getElementById('getStartedBottom').addEventListener('click', function() {
      // alert("Welcome to Wandlust! Let's start planning your adventure.");
      // Here you would normally redirect to a registration or booking page
    // });
    
    // Initialize everything
    window.addEventListener('load', () => {
      initThreeJS();
      initScrollAnimation();
      
      // Add parallax effect on scroll
      window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (particles) {
          particles.rotation.y = scrollY * 0.0002;
        }
      });
    });


    // ==================================================
    // Add this loading animation functionality
document.addEventListener('DOMContentLoaded', function() {
  // Get the loader element
  const pageLoader = document.getElementById('page-loader');
  
  // Get only the "Begin Your Journey" button (bottom button)
  const getStartedBottomBtn = document.getElementById('getStartedBottom');
  
  // Function to show the loader and redirect after delay
  function showLoaderAndRedirect(event) {
    // Prevent the default action
    event.preventDefault();
    
    // Show the loader
    pageLoader.classList.add('show');
    
    // Simulate page loading (you can adjust the timing as needed)
    // After 3 seconds, redirect to your homepage
    setTimeout(function() {
      // Replace '/homepage' with your actual homepage URL
      window.location.href = '/listing'; // Note: I kept your original URL from the form action
    }, 3000);
  }
  
  // Add click event listener ONLY to the "Begin Your Journey" button
  getStartedBottomBtn.addEventListener('click', showLoaderAndRedirect);
  
  // The top "Get Started" button keeps its original functionality
  // Make sure your existing code for the getStarted button remains intact
  
  // Optional: Add loading animation when the page initially loads
  // This would show the animation when someone first arrives at your landing page
  /*
  window.addEventListener('load', function() {
    pageLoader.classList.add('show');
    
    setTimeout(function() {
      pageLoader.classList.remove('show');
    }, 2000);
  });
  */
});
