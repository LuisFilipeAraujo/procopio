function toggleImagem() {
  const img = document.getElementById('minhaImagem');
  if (img.style.width === '500px') {
    img.style.width = '700px';
    img.style.height = '140px';
  } else {
    img.style.width = '500px';
    img.style.height = '100px';
  }
}