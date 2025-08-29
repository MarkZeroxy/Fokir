// TYPE-WRITER ANIMATION

let textBase = "Professional Web De";
let jobs = ["veloper", "signer"];
let jobIdx = 0;
let i = 0;
let reverse = false;

function typeWriter() {
  var textJitter = Math.floor(Math.random() * (70 - 45) + 80);

  // Check if we want to remove text ('reverse'), or add it.
  if (reverse) {
    if (document.getElementById("text").innerHTML.length > textBase.length) {
      // We're still in the process of removing the job
      document.getElementById("text").innerHTML = document
        .getElementById("text")
        .innerHTML.slice(0, -1);
      setTimeout(typeWriter, textJitter);
    } else {
      // deleting done. Set next job, and repeat with typing by
      // setting reverse to false
      jobIdx = (jobIdx+1) % 2;
      reverse = false;
      setTimeout(typeWriter, 700);
    }
  } else {
    // We're adding text
    if (i === (textBase + jobs[jobIdx]).length) {
      // Line is done. Wait and then reverse
      i = textBase.length;
      reverse = true;

      // Wait a second, then start deleting
      setTimeout(typeWriter, 1000);
    } else {
      // Write text like a typewriter
      if (i < (textBase + jobs[jobIdx]).length) {
        document.getElementById("text").innerHTML = document.getElementById("text").innerHTML + (
          textBase + jobs[jobIdx]
        ).charAt(i);
        i++;
        setTimeout(typeWriter, textJitter);
      }
    }
  }
}

typeWriter();

// COUNT-UP ANIMATION

$(document).ready(function() {
  var a = 0;

  $(window).scroll(function() {
    var oTop = $('.sec4').offset().top - window.innerHeight;
    if (a == 0 && $(window).scrollTop() > oTop) {
      $('.counter-value').each(function() {
        var $this = $(this),
            countTo = $this.attr('data-count');

        $({ countNum: $this.text() }).animate(
          { countNum: countTo },
          {
            duration: 2000,
            easing: 'swing',
            step: function() {
              $this.text(Math.floor(this.countNum));
            },
            complete: function() {
              $this.text(this.countNum);
            }
          }
        );
      });
      a = 1;
    }
  });
});

// عناصر عامة
// ================== SELECTORS ==================


// SEC1 (about)
const imgFrame = document.querySelector(".img-frame");
const icons = document.querySelectorAll(".img-intro-hover a");
const rightSide = document.querySelectorAll(".right-side > *");

// SEC2 (services)
const servicesSection = document.querySelector("#services");
const title = servicesSection.querySelector(".sec-title");
const divider = servicesSection.querySelector(".divider");
const cards = servicesSection.querySelectorAll(".service-card");

// SEC3 (portfolio)
const portSection = document.querySelector("#portfolio");
const portTitle = portSection.querySelector(".sec-title");
const portDivider = portSection.querySelector(".divider");
const portButtons = portSection.querySelectorAll(".sec3-options button");
const portItems = portSection.querySelectorAll(".img-wrapper");

// SEC4 (stats)
const statsSection = document.querySelector(".sec4");
const stats = statsSection.querySelectorAll(".stats");

// SEC5 (testimonials)
const testSection = document.querySelector("#test");
const testTitle = testSection.querySelector(".sec-title");
const testDivider = testSection.querySelector(".divider");
const testCards = testSection.querySelectorAll(".testimonial-card");
const testParagraphs = testSection.querySelectorAll(".testimony-text p");

// SEC6 (blog)
const blogSection = document.querySelector("#blog");
const blogTitle = blogSection.querySelector(".sec-title");
const blogDivider = blogSection.querySelector(".divider");
const blogCards = blogSection.querySelectorAll(".blog-card");
const blogTexts = blogSection.querySelectorAll(".blog-card-text");

// SEC7 (contact)
const contactSection = document.querySelector("#contact");
const contactTitle = contactSection.querySelector(".sec-title");
const contactDivider = contactSection.querySelector(".divider");
const contactForm = contactSection.querySelector(".form-wrapper");



// ================== OBSERVER ==================
const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;

        // --------- SEC1 (about) ---------
        if (target.id === "about") {
          imgFrame.classList.add("zoom-in");

          icons.forEach((icon, index) => {
            setTimeout(() => icon.classList.add("slide-down"), index * 150);
          });

          rightSide.forEach((el, index) => {
            setTimeout(() => el.classList.add("slide-right"), index * 200);
          });

          obs.unobserve(target);
        }

        // --------- SEC2 (services) ---------
        if (target.id === "services") {
          title.classList.add("animate");
          divider.classList.add("animate");

          cards.forEach((card, index) => {
            setTimeout(() => card.classList.add("animate"), index * 200);
          });

          obs.unobserve(target);
        }

        // --------- SEC3 (portfolio) ---------
        if (target.id === "portfolio") {
          portTitle.classList.add("animate");
          portDivider.classList.add("animate");

          portButtons.forEach((btn, index) => {
            setTimeout(() => btn.classList.add("fade-up"), index * 150);
          });

          portItems.forEach((item, index) => {
            setTimeout(() => item.classList.add("fade-scale"), index * 200);
          });

          obs.unobserve(target);
        }

        // --------- SEC4 (stats) ---------
        if (target.classList.contains("sec4")) {
          stats.forEach((stat, index) => {
            setTimeout(() => {
              stat.classList.add("show");
              const counter = stat.querySelector(".counter-value");
              const targetValue = parseInt(counter.getAttribute("data-count"));
              animateCounter(counter, targetValue);
            }, index * 200);
          });

          obs.unobserve(target);
        }

        // --------- SEC5 (testimonials) ---------
        if (target.id === "test") {
          testTitle.classList.add("animate");
          testDivider.classList.add("animate");

          testCards.forEach((card, index) => {
            setTimeout(() => card.classList.add("fade-up"), index * 200);
          });

          testParagraphs.forEach((p, index) => {
            setTimeout(() => p.classList.add("fade-in"), index * 250);
          });

          obs.unobserve(target);
        }

        // --------- SEC6 (blog) ---------
        if (target.id === "blog") {
          blogTitle.classList.add("animate");
          blogDivider.classList.add("animate");

          blogCards.forEach((card, index) => {
            setTimeout(() => card.classList.add("fade-up"), index * 200);
          });

          blogTexts.forEach((text, index) => {
            setTimeout(() => text.classList.add("fade-in"), index * 250);
          });

          obs.unobserve(target);
        }

        // --------- SEC7 (contact) ---------
        if (target.id === "contact") {
          contactTitle.classList.add("animate");
          contactDivider.classList.add("animate");

          contactForm.classList.add("fade-up");

          obs.unobserve(target);
        }
      }
    });
  },
  { threshold: 0.3 }
);

// ================== OBSERVE SECTIONS ==================
observer.observe(document.querySelector("#about"));
observer.observe(document.querySelector("#services"));
observer.observe(document.querySelector("#portfolio"));
observer.observe(document.querySelector(".sec4"));
observer.observe(document.querySelector("#test"));
observer.observe(document.querySelector("#blog"));
observer.observe(document.querySelector("#contact"));