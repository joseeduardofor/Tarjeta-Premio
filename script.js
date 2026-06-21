const productoImagen = document.getElementById('productoImagen');
const modalImagen = document.getElementById('modalImagen');
const colorBotones = document.querySelectorAll('.color');
const colorDescripcion = document.getElementById('colorDescripcion');

colorBotones.forEach(button => {
  button.addEventListener('click', () => {
    colorBotones.forEach(btn => btn.classList.remove('activo'));
    button.classList.add('activo');

    const nuevaImagen = button.dataset.img;
    const colorNombre = button.dataset.color;

    productoImagen.src = nuevaImagen;
    productoImagen.alt = `Poloche California color ${colorNombre}`;
    modalImagen.src = nuevaImagen;
    modalImagen.alt = `Poloche California ampliada color ${colorNombre}`;
    colorDescripcion.textContent = `Color seleccionado: ${colorNombre}`;
  });
});

// Compra: mostrar estado de éxito al pulsar
const btnComprar = document.getElementById('btnComprar');
if(btnComprar){
  const originalText = btnComprar.innerHTML;
  btnComprar.addEventListener('click', () => {
    btnComprar.disabled = true;
    btnComprar.classList.add('success');
    btnComprar.innerHTML = '✓ Compra exitosa';
    setTimeout(() => {
      btnComprar.disabled = false;
      btnComprar.classList.remove('success');
      btnComprar.innerHTML = originalText;
    }, 3000);
  });
}
