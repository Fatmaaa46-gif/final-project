
$(document).ready(function(){
  $(".owl-carousel").owlCarousel(
    {
        items : 5,
        nav : true,
        navText : ['<i class="fa-solid fa-chevron-left bg-light text-black bg-white px-1 py-3 shadow rounded-end"></i>' , '<i class="fa-solid fa-chevron-right text-black bg-white px-1 py-3 shadow rounded-start"></i>'],
        loop : true
    }
  );
});


document.addEventListener('DOMContentLoaded', function() {
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });
});



/* apple watch */

document.addEventListener('DOMContentLoaded', function() {
    const quantityInput = document.getElementById('quantity');
    const decrementButton = document.getElementById('decrement');
    const incrementButton = document.getElementById('increment');
    
    // Decrement button functionality
    decrementButton.addEventListener('click', () => {
        let value = parseInt(quantityInput.value);
        if (value > parseInt(quantityInput.min)) {
            quantityInput.value = value - 1;
        }
    });
    
    // Increment button functionality
    incrementButton.addEventListener('click', () => {
        let value = parseInt(quantityInput.value);
        if (value < parseInt(quantityInput.max)) {
            quantityInput.value = value + 1;
        }
    });
    
    
});