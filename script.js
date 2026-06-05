// ============================================
// NAVBAR SCROLL
// ============================================
window.addEventListener("scroll", function () {
  var navbar = document.querySelector(".dark-nav");
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
});

// ============================================
// MAIN SCRIPTS
// ============================================
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // CURSOR GLOW
  var cursorGlow = document.querySelector(".cursor-glow");
  if (cursorGlow && !reducedMotion && window.innerWidth > 768) {
    window.addEventListener("mousemove", function (e) {
      cursorGlow.style.left = e.clientX + "px";
      cursorGlow.style.top = e.clientY + "px";
    });
  }

  // SCROLL REVEAL
  var revealNodes = document.querySelectorAll(".reveal");
  if (revealNodes.length) {
    revealNodes.forEach(function (node, index) {
      node.style.transitionDelay = (index % 8) * 70 + "ms";
    });

    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    revealNodes.forEach(function (node) {
      revealObserver.observe(node);
    });
  }

  // COUNTERS
  var counters = document.querySelectorAll(".counter");
  if (counters.length) {
    var counterObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var targetNode = entry.target;
          var goal = parseInt(targetNode.getAttribute("data-target") || "0", 10);
          var duration = 1700;
          var startTime = null;

          var suffix = targetNode.getAttribute("data-suffix") || "";

          function animateCounter(time) {
            if (!startTime) startTime = time;
            var progress = Math.min((time - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = Math.round(goal * eased);
            if (progress < 1) {
              targetNode.textContent = current;
              requestAnimationFrame(animateCounter);
            } else {
              targetNode.textContent = current + suffix;
            }
          }

          requestAnimationFrame(animateCounter);
          observer.unobserve(targetNode);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  // TILT CARDS
  var tiltCards = document.querySelectorAll(".tilt-card");
  if (tiltCards.length && !reducedMotion && window.innerWidth > 991) {
    tiltCards.forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        var rotateY = (px - 0.5) * 8;
        var rotateX = (0.5 - py) * 8;
        card.style.transform = "perspective(900px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  // MAGNETIC BUTTONS
  var magneticButtons = document.querySelectorAll(".magnetic-btn");
  if (magneticButtons.length && !reducedMotion && window.innerWidth > 991) {
    magneticButtons.forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = "translate(" + x * 0.14 + "px," + y * 0.2 + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

})();

// ============================================
// YOUTUBE VIDEO REVEAL
// ============================================
var videos = document.querySelectorAll(".reveal-video");

function showVideos() {
  videos.forEach(function (video, index) {
    var top = video.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      setTimeout(function () {
        video.classList.add("show");
      }, index * 400);
    }
  });
}

window.addEventListener("scroll", showVideos);
window.addEventListener("load", showVideos);

// ============================================
// SOURDOUGH ICON REVEAL
// ============================================
var items = document.querySelectorAll(".reveal-item");

function revealIcons() {
  items.forEach(function (item, index) {
    var top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      setTimeout(function () {
        item.classList.add("show");
      }, index * 200);
    }
  });
}

window.addEventListener("scroll", revealIcons);
window.addEventListener("load", revealIcons);

// ============================================
// MENU TABS
// ============================================
(function () {
  var tabs = document.querySelectorAll(".menu-tab");
  var cats = document.querySelectorAll(".menu-cat");

  if (!tabs.length) return;

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      // Update active tab
      tabs.forEach(function (t) { t.classList.remove("active"); });
      tab.classList.add("active");

      // Show correct category
      var cat = tab.getAttribute("data-cat");
      cats.forEach(function (c) {
        if (c.id === "cat-" + cat) {
          c.classList.remove("d-none");
          // Re-trigger reveal for newly shown items
          var newReveals = c.querySelectorAll(".reveal");
          newReveals.forEach(function (el) {
            el.classList.add("show");
          });
        } else {
          c.classList.add("d-none");
        }
      });
    });
  });
})();

// ============================================
// SMOOTH SCROLL FOR NAV LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener("click", function (e) {
    var target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });

      // Update active nav link
      document.querySelectorAll(".nav-link").forEach(function (link) {
        link.classList.remove("active");
      });
      this.classList.add("active");
    }
  });
});
