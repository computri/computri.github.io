const shiftButton = document.querySelector('#shift');
if (shiftButton) {
  shiftButton.addEventListener('click', () => {
    const plate = document.getElementById(shiftButton.getAttribute('aria-controls'));
    const shifted = plate.classList.toggle('shift');
    shiftButton.setAttribute('aria-pressed', String(shifted));
  });
}
