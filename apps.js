const modal = document.querySelector("#adminLoginForm");
const adminButton = document.querySelector("#admin");
const closeButton = document.querySelector("#closeButton");
const overlay = document.querySelector("#overlay");
const login = document.querySelector("#login");
 

const openModal = function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

if (adminButton) {
  adminButton.addEventListener("click", function (e) {
    e.preventDefault();
    openModal();
    console.log("Admin button clicked, modal opened.");
  });
}

if (closeButton) {
  closeButton.addEventListener("click", function () {
    closeModal();
  });
}

if (overlay) {
  overlay.addEventListener("click", closeModal);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
    console.log("Escape key pressed, modal closed.");
  }
});

if (login) {
  login.addEventListener("click", function (event) {
    event.preventDefault();
    const email = document.querySelector("#admin-email").value;
    const password = document.querySelector("#admin-password").value;
    if (!email || !password) {
      alert("Please provide email and password");
    } else if (email === "muktarabdulkedr957@gmail.com" && password === "123") {
      alert("Login successful");
      window.location.href = "hucisa.html";
    } else {
      alert("Invalid credentials");
    }
  });
}

 
document.addEventListener("DOMContentLoaded", function () {
  const submitButton = document.querySelector("#join-submit");

  if (submitButton) {
    submitButton.addEventListener("click", function (event) {
      event.preventDefault();

      const username = document.querySelector("#join-username").value;
      const email = document.querySelector("#join-email").value;
      const huId = document.querySelector("#join-hu-id").value;
      const department = document.querySelector("#join-department").value;
      const year = document.querySelector("#join-year").value;
      const phone = document.querySelector("#join-phone").value;
      const reason = document.querySelector("#join-reason").value;

      alert(
        `Form Submitted Successfully!\n\n` +
          `Username: ${username}\n` +
          `Email: ${email}\n` +
          `HU ID: ${huId}\n` +
          `Department: ${department}\n` +
          `Year: ${year}\n` +
          `Phone: ${phone}\n` +
          `Reason: ${reason}`
      );
    });
  }

  
});

const menuToggle = document.getElementById("menuToggle");
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const navContainer = document.getElementById("navContainer");
    if (navContainer) navContainer.classList.toggle("active");
  });
}

window.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.header');
  const menuItem2 = document.querySelector('.section');

  const stikNav = function(entries) {
    const [entry] = entries;
    if (!entry.isIntersecting) {
      nav.classList.add('sticky');
    } else {
      nav.classList.remove('sticky');
    }
  };

  const header = new IntersectionObserver(stikNav, {
    root: null,
    threshold: 0,
    rootMargin: "-50px",
  });

  header.observe(menuItem2);
});

const toggleBtn = document.querySelector('.color-toggle');

  document.body.classList.add('light-mode');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      document.body.classList.toggle('dark-mode');

    });
  }
  document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".box").forEach((box) => {
    const reviewId = box.getAttribute("data-id"); 
    const likeBtn = box.querySelector(".like-btn"); 
    const countSpan = box.querySelector(".like-count"); 
    if (!countSpan || !likeBtn) {
      console.error(`Like elements not found for review ${reviewId}`);
      return; 
    }

    
    const savedCount = localStorage.getItem(reviewId);
    console.log(`Saved count for ${reviewId}: ${savedCount}`);

  
    countSpan.innerText = savedCount ? savedCount : "0";

    
    likeBtn.addEventListener("click", () => {
      let count = parseInt(countSpan.innerText) || 0; 
      count++; 
      countSpan.innerText = count; 
      localStorage.setItem(reviewId, count); 
      console.log(`New count for ${reviewId}: ${count}`);
    });
  });
});
