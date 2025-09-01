let isClicked = false;
let hamburger = document.querySelector('.hamburger');
hamburger.addEventListener('click', () => {
    if (isClicked) 
        hamburger.classList.remove('active');
    else 
        hamburger.classList.add('active');
    
    isClicked = !isClicked;

});