// Smooth scroll for nav links

document.querySelectorAll('nav a').forEach(anchor => {

  anchor.addEventListener('click', function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute('href')).scrollIntoView({

      behavior: 'smooth'

    });

  });

});

// Animate skill bars on scroll

window.addEventListener('scroll', () => {

  const skills = document.querySelector('#skills');

  const position = skills.getBoundingClientRect().top;

  const screenPosition = window.innerHeight / 1.3;

  if (position < screenPosition) {

    document.querySelectorAll('.progress').forEach(bar => {

      bar.style.width = bar.classList.contains('html') ? '90%' :

                        bar.classList.contains('css') ? '85%' :

                        bar.classList.contains('js') ? '80%' : '0';

    });

  }

});