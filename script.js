const fileUpload = document.getElementById('fileUpload');
const photoGallery = document.getElementById('photoGallery');

fileUpload.addEventListener('change', () => {
  photoGallery.innerHTML = '';
  Array.from(fileUpload.files).forEach(file => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.style.width = '200px';
      img.style.margin = '10px';
      photoGallery.appendChild(img);

      const link = document.createElement('a');
      link.href = e.target.result;
      link.download = file.name;
      link.textContent = '📥 Télécharger';
      photoGallery.appendChild(link);
    };
    reader.readAsDataURL(file);
  });
});
