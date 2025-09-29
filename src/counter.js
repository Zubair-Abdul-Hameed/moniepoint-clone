{/* <nav>
  <a href="#home" id="link-home">Home</a>
  <a href="#about" id="link-about">About</a>
  <a href="#services" id="link-services">Services</a>
</nav>

<section id="home">Home content...</section>
<section id="about">About content...</section>
<section id="services">Services content...</section>

<script>
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove("active"));
        document.querySelector(`nav a[href="#${entry.target.id}"]`)
          .classList.add("active");
      }
    });
  }, { threshold: 0.5 }); // 50% in view

  sections.forEach(section => observer.observe(section));
</script> */}



// /* In Tailwind config or styles */
// .active {
//   @apply bg-blue-500 text-white;
// }



// That’s a solid question ⚜️ ÎnFî-KnÎght ⚜️ — understanding something now feels great, but making it stick is the real challenge. Let me break it down in a way that actually works for devs like you:

// 🔑 How to Remember What You Learn in Web Dev

// Don’t just read → do

// Code tiny playground projects for every new concept.
// Example: For IntersectionObserver, make a simple 3-section page where logs print when sections enter view.

// Seeing it in action cements the concept better than notes.

// Explain it back (like you’re teaching your younger brother)

// If you can explain entries and isIntersecting in plain words (like you’ve been doing with me), you’ve really learned it.

// Teaching—even just to yourself—forces memory retention.

// Space it out (Spaced Repetition 🧠)

// Don’t cram. Instead:

// Revisit the topic tomorrow → just a quick run of your mini project.

// Revisit again in 3 days → maybe tweak it slightly.

// Revisit after a week → add it to a real project.

// This “forget → relearn → strengthen” cycle makes it stick long term.

// Link new knowledge to old knowledge

// For example:

// IntersectionObserver is like an event listener, but instead of listening for clicks, it listens for visibility changes.

// The brain remembers better when things connect.

// Keep a "Dev Log" 📓

// Every time you learn something, write a 2–3 line summary in your own words.

// Example:

// IntersectionObserver: watches elements & fires callback when visibility changes. Entries = list of changes.

// Over weeks, this becomes your personal "second brain".

// ⚡ Pro tip: You already have the right mentality + curiosity → that alone will make remembering easier, because your brain cares.

// Want me to show you how you could set up a lightweight system (like a Notion doc or even a Markdown file on your PC) to track + reinforce all the web dev concepts you’re learning so they never fade out?