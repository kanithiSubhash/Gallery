  let currentImageIndex = 0;
  let images = [];

  function openLightbox(img) {
    images = Array.from(document.querySelectorAll('.gallery img'));
    currentImageIndex = images.indexOf(img);

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
  }

  function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
  }

  function changeImage(direction) {
    currentImageIndex = (currentImageIndex + direction + images.length) % images.length;
    document.getElementById('lightbox-img').src = images[currentImageIndex].src;
  }

  function filterImage(category) {
    const allImages = document.querySelectorAll('.gallery .image');
    allImages.forEach(img => {
      img.style.display = (category === 'all' || img.dataset.category === category) ? 'block' : 'none';
    });
  }