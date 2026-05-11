/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

if (navToggle) {
   navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'))
}

/*=============== REMOVE MENU MOBILE ===============*/
if (navClose) {
   navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'))
}

const navLinks = document.querySelectorAll('.nav__link')
navLinks.forEach(link => {
   link.addEventListener('click', () => navMenu.classList.remove('show-menu'))
})

/*=============== HOME TYPED JS ===============*/
const typed = new Typed('.home__typed', {
   strings: ['Web Developer', 'Web Designer', 'Frontend Developer','SEO Optimizer ', 'Freelancer'],
   typeSpeed: 80,
   backSpeed: 50,
   backDelay: 1500,
   loop: true,
})

/*=============== ADD SHADOW HEADER ===============*/
const shadowHeader = () => {
   const header = document.getElementById('header')
   window.scrollY >= 50 ? header.classList.add('shadow-header')
                        : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowHeader)

/*=============== CONTACT EMAIL JS ===============*/
const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message')

const sendEmail = (e) => {
   e.preventDefault()

   emailjs.sendForm('service_xhs0n6l', 'template_uhq308n', '#contact-form')
      .then(() => {
         contactMessage.textContent = 'Message sent successfully ✅'
         contactMessage.style.color = 'var(--first-color)'

         setTimeout(() => { contactMessage.textContent = '' }, 5000)
         contactForm.reset()
      }, () => {
         contactMessage.textContent = 'Message not sent (service error) ❌'
         contactMessage.style.color = '#ff4444'
      })
}

if (contactForm) contactForm.addEventListener('submit', sendEmail)

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
   const scrollUpBtn = document.getElementById('scroll-up')
   window.scrollY >= 350 ? scrollUpBtn.classList.add('show-scroll')
                         : scrollUpBtn.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
   const scrollDown = window.scrollY

   sections.forEach(current => {
      const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 58,
            sectionId = current.getAttribute('id'),
            sectionClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

      if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
         sectionClass.classList.add('active-link')
      } else {
         sectionClass.classList.remove('active-link')
      }
   })
}
window.addEventListener('scroll', scrollActive)

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
   origin: 'top',
   distance: '60px',
   duration: 2500,
   delay: 400,
})

sr.reveal('.home__data, .about__img, .projects__card, .contact__info')
sr.reveal('.home__img, .about__data', { origin: 'bottom' })
sr.reveal('.education__item', { origin: 'left', interval: 200 })
sr.reveal('.footer__container', { origin: 'top' })
