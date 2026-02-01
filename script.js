document.addEventListener('DOMContentLoaded', function() {
  const modalWindow = document.getElementById('apartmentsSelectionModal');
  const overlay = document.querySelector('.modal__overlay');
  const openButtons = document.querySelectorAll('.cta__button');
  const closeButtons = document.querySelectorAll('[data-close]');
  const formModalWindow = document.getElementById('selectionForm');
  const successMessage = document.getElementById('formSuccess');


  openButtons.forEach(function(button) {
    button.addEventListener('click', function() {
    overlay.style.display = 'block';
    modalWindow.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    });
  });

   const closeModalWindow = function() {
    modalWindow.setAttribute('hidden', '');
    document.body.style.overflow = '';
    formModalWindow.reset();
    successMessage.setAttribute('hidden', '');
   };

   closeButtons.forEach(function(button) {
    button.addEventListener('click', closeModalWindow)
   });

   document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeModalWindow();
  }
   });

  formModalWindow.addEventListener('submit', function(event) {
    event.preventDefault();

    const checkIn = formModalWindow.checkIn.value;
    const checkOut = formModalWindow.checkOut.value;
    const guests = formModalWindow.guests.value;
    const phone = formModalWindow.phone.value;

    if (!checkIn || !checkOut || !guests || !phone) {
      alert('Пожалуйста, заполните обязательные поля!');
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      alert('Дата выезда должны быть позже даты заезда!');
      return;
    }

    successMessage.removeAttribute('hidden');
    formModalWindow.querySelector('.modal__submit').disabled = true;

    setTimeout(function() {
      closeModalWindow();
      formModalWindow.querySelector('.modal__submit').disabled = false;
    }, 10000);

  });

});
