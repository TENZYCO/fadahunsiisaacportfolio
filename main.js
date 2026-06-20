const words = [
      "Front-end Developer",
      "Back-end Developer",
      "Graphic Designer"
    ];

    let wordIndex = 0;
    let charIndex = 0;

    const text = document.querySelector(".text");

    function typeEffect() {

      if(charIndex < words[wordIndex].length){

        text.textContent += words[wordIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

      } else {

        setTimeout(eraseEffect, 1000);

      }
    }

    function eraseEffect(){

      if(charIndex > 0){

        text.textContent =
        words[wordIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

      } else {

        wordIndex++;

        if(wordIndex >= words.length){
          wordIndex = 0;
        }

        setTimeout(typeEffect, 500);
      }
    }

    typeEffect();

    const toggleBtn = document.querySelector('.toggle_btn')
const toggleBtnIcon = document.querySelector('.toggle_btn i')
const dropmenu = document.querySelector('.dropdown')
const head = document.querySelector('.sidebar')

toggleBtn.onclick = function () {
    dropmenu.classList.toggle('open')
    const isopen = dropmenu.classList.contains('open') 

    toggleBtnIcon.classList = isopen
    '<i class="fa-solid fa-bars"></i>'
    '<i class="fa-solid fa-x"></i>'
}

// const head = document.querySelector('.sidebar')
function hideSidebar() {
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'none'
    dropmenu.classList.toggle('open')
}

const counters = document.querySelectorAll('.percentage');

const startCounting = (counter) => {
  const target = +counter.getAttribute('data-target');
  let count = 0;

  const update = () => {
    const increment = target / 100;

    if (count < target) {
      count += increment;
      counter.innerText = Math.ceil(count).toLocaleString();
      requestAnimationFrame(update);
    } else {
      counter.innerText = target.toLocaleString();
    }
  };

  update();
};

// Trigger when visible
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      startCounting(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => {
  observer.observe(counter);
});

// let send = document.querySelector('.send');
// send.onclick = function () {
//   alert('Contact Sucessfully');
//   send.alert.style.color = "#03f523";
// };

function changeTitle() {
      const titles = ['✨ Front-end Developer', '💡 Graphic Designer', '✨ Back-end Developer'];
      const currentTitle = document.getElementById('siteTitle');
      const randomTitle = titles[Math.floor(Math.random() * titles.length)];
      
      currentTitle.textContent = randomTitle;
      showNotification('📝 Title changed to: ${randomTitle}');
    }


document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Get input values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("message").value;

    // Your WhatsApp number
    let whatsappNumber = "2348149159816";

    // Create WhatsApp message
    let text =
`Hello, I contacted you from your website.%0A%0A
Name: ${name}%0A
Email: ${email}%0A
Phone: ${phone}%0A
Message: ${message}`;

    // Redirect to WhatsApp
    let whatsappURL = `https://wa.me/${whatsappNumber}?text=${text}`;

    window.open(whatsappURL, "_blank");
});

//VOICE NOTE//
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

let isPlaying = false;

musicBtn.addEventListener("click", () => {
if(isPlaying){
bgMusic.pause();
musicBtn.innerHTML = "🎧 Voice Off";
}else{
bgMusic.play();
musicBtn.innerHTML = "🎧 Voice On";
}
isPlaying = !isPlaying;
});