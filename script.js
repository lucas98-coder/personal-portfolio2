console.log("JS file loaded ✅");
document.documentElement.getAttribute("data-theme")

const supabaseUrl = "https://eoyhnrnsbrujaenwsklo.supabase.co";
const supabase_anon_key= "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVveWhucm5zYnJ1amFlbndza2xvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg4NDA2NTQsImV4cCI6MjA4NDQxNjY1NH0.XE3uAJvQsqMWxxfeZomEJNqlhbluzfiKnW5NzX1dFU8";

const supabaseClient = window.supabase.createClient(
  supabaseUrl,
  supabase_anon_key
);

console.log(" Supabase Connected");
// Form logic
const form = document.getElementById("Contact_form");
console.log("Form found:", form);

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    console.log("Form data:", name, email, message);

    if (!name || !email || !message) {
      alert("Please fill all fields ❌");
      return;
    }

    const { error } = await supabaseClient
      .from("messages")
      .insert([{ name, email, message }]);

    if (error) {
      console.error("Supabase error:", error);
      alert("Failed to send message ❌");
    } else {
      alert("Message sent successfully ✅");
      form.reset();
    }
  });
}




// Button scroll logic
const seeWorkBtn = document.getElementById("seeWorkBtn");
if (seeWorkBtn) {
  seeWorkBtn.addEventListener("click", function () {
    document.getElementById("Work").scrollIntoView({ behavior: "smooth" });
  });
}

// navbar toggle logic
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".nav-container");
  navbar.style.background =
    window.scrollY > 50
      ? "rgba(255,255,255,0.85)"
      : "rgba(255,255,255,0.6)";
});

const toggleBtn = document.getElementById("themeToggle");
const root = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  root.setAttribute("data-theme", savedTheme);
  toggleBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";
}

// Toggle theme
toggleBtn.addEventListener("click", () => {
  const isDark = root.getAttribute("data-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";

  root.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  toggleBtn.textContent = newTheme === "dark" ? "☀️" : "🌙";
});


// Scroll reveal animations
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",

  }
);

revealElements.forEach((el) => revealObserver.observe(el));
