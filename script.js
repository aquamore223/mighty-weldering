function openLightbox(card) {
  const img = card.querySelector("img").src;
  document.getElementById("lightbox-img").src = img;
  document.getElementById("lightbox").style.display = "flex";
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}
