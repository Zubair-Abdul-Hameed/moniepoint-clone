import './style.css'

const innerProductEl = document.querySelectorAll('.product-inner');
const innerUlEl = document.querySelectorAll('.product-ul');
const allFirstLiProductEl = document.querySelectorAll('.first-li');
const allSecondLiProductEl = document.querySelectorAll('.second-li');
const allCompanyBtnLi = document.querySelectorAll('.company-li');
const regionSelectorEls = document.querySelectorAll(".region-selector") 
const modal = document.querySelector("#modal")
const allRegionLi = document.querySelectorAll(".region-li")
const allRemoveModalEls = document.querySelectorAll(".remove-modal")

// Hover effect for product-inner elements
// When hovering over a product-inner, it highlights itself and shows the corresponding ul while hiding others
innerProductEl.forEach(el => {
    el.addEventListener('mouseenter', () => {
        let target = el.getAttribute('data-target');
        innerProductEl.forEach(item => {
            item.classList.remove('bg-[#c4e9fd66]');
        });
        el.classList.add('bg-[#c4e9fd66]');
        innerUlEl.forEach(item => {
            item.classList.add('hidden');
        })
        innerUlEl[target].classList.remove('hidden');
        innerUlEl[target].classList.add('flex');   
    });
});

// Hover effect for first and second li elements
// When hovering over a first li, it highlights itself and resets all second lis
// When hovering over a second li, it highlights itself and resets all first lis
// Hover effect for first and second li elements
// When hovering over a first li, it highlights itself along with all other first li and resets all second lis
// When hovering over a second li, it highlights itself along with all other second li and resets all first lis
// Assuming each li contains an SVG with VARING NUMBERS OF paths
// dataset is how we access data attributes in JS, e.g., data-original-fill
// STEP 1: Save original SVG colors for first li
allFirstLiProductEl.forEach(item => {
  item.querySelectorAll("svg path").forEach(path => {
    if (!path.dataset.originalFill) {
      path.dataset.originalFill = path.getAttribute("fill"); // store original
    }
  });
});

// STEP 2: Save original SVG colors for second li
allSecondLiProductEl.forEach(item => {
  item.querySelectorAll("svg path").forEach(path => {
    if (!path.dataset.originalFill) {
      path.dataset.originalFill = path.getAttribute("fill"); // store original
    }
  });
});

// STEP 3: Function to reset SVG colors to original for a given list of items
function resetItems(items) {
    items.forEach(item => {
        item.querySelectorAll("svg path").forEach(path => {
            path.setAttribute("fill", path.dataset.originalFill)
        })
        const span = item.querySelector('span');
        const h6 = item.querySelector('h6');
        span.classList.remove('bg-[#0357ee]');
        span.classList.add('bg-[#e1f4ee]');
        h6.classList.remove('text-[#0357ee]');
        h6.classList.add('text-[#031335]');
    })    
}

// STEP 4: Function to set SVG colors to white and change span and h6 styles for a given list of items
function SetItems(items) {
    items.forEach(item => {
        item.querySelectorAll("svg path").forEach(path => {
            path.setAttribute("fill", "white")
        })
        const span = item.querySelector('span');
        const h6 = item.querySelector('h6');
        span.classList.remove('bg-[#e1f4ee]');
        span.classList.add('bg-[#0357ee]');
        h6.classList.remove('text-[#031335]');
        h6.classList.add('text-[#0357ee]');
    })  
}

// STEP 5: Add event listeners to first and second li elements
allFirstLiProductEl.forEach(el => {
    el.addEventListener('mouseenter', () => {
        resetItems(allSecondLiProductEl);
        SetItems(allFirstLiProductEl);
    })
})

allSecondLiProductEl.forEach(el => {
    el.addEventListener('mouseenter', () => {
        resetItems(allFirstLiProductEl);
        SetItems(allSecondLiProductEl);
    })
})

// Hover effect for company li elements

allCompanyBtnLi.forEach(el => {
    // Save original SVG colors for company li
    el.querySelectorAll("svg path").forEach(path => {
        if (!path.dataset.originalFill) {
          path.dataset.originalFill = path.getAttribute("fill"); // store original
        }
    });

    el.addEventListener('mouseenter', () => {
        // Reset all company li SVG colors to original
        allCompanyBtnLi.forEach(item => {
            item.querySelectorAll("svg path").forEach(path => {
                path.setAttribute("fill", path.dataset.originalFill)
            })
            const span = item.querySelector('span');
            const h6 = item.querySelector('h6');
            span.classList.remove('bg-[#0357ee]');
            span.classList.add('bg-[#c4e9fd]');
            h6.classList.remove('text-[#0357ee]');
            h6.classList.add('text-[#031335]');
        })

        // Set hovered company li SVG colors to white and change span and h6 styles
        el.querySelectorAll("svg path").forEach(path => {
            path.setAttribute("fill", "white")
        })
        const span = el.querySelector('span');
        const h6 = el.querySelector('h6');
        span.classList.remove('bg-[#c4e9fd]');
        span.classList.add('bg-[#0357ee]');
        h6.classList.remove('text-[#031335]');
        h6.classList.add('text-[#0357ee]');
    })
})

regionSelectorEls.forEach(el => {
    el.addEventListener("click", () => {
    modal.classList.remove("hidden")
    modal.classList.add("flex")
    document.body.classList.add("overflow-hidden")
    })
})  

allRegionLi.forEach(item => {
    item.addEventListener("mouseenter", () => {
        item.classList.add("bg-[#e6f6fe]")
    })
    item.addEventListener("mouseleave", () => {
        item.classList.remove("bg-[#e6f6fe]")
    })
})

allRemoveModalEls.forEach(el => {
    el.addEventListener("click", () => {
    modal.classList.remove("flex")
    modal.classList.add("hidden")
    document.body.classList.remove("overflow-hidden") 
    })
})


// Highlight as you scroll
// Intersection Observer:- the callback is called when ever an entry is available, and an entry becomes available whenever an observed element or a group of observed element change visibility state?
// The entries argument is an array of object, in which each object represents an element whose "visibily jus changed". and the element is one of the element we told the observer to track

const sections = document.querySelectorAll(".tools");
const navBtns = document.querySelectorAll(".subnav-btn");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Remove highlight from all
        navBtns.forEach(btn => {
            btn.classList.remove("bg-[#c4e9fd]")
            btn.classList.remove("text-[#092256]")
        });
        // Highlight the one that matches the section
        const activeBtn = document.querySelector(`[data-target='${entry.target.id}']`);
        activeBtn.classList.add("bg-[#c4e9fd]");
        activeBtn.classList.add("text-[#092256]");
      }
    });
  },
  { threshold: 0.6 } // 60% of section must be visible before highlight changes
);

sections.forEach(section => observer.observe(section));


// testimonial js
const circles = document.querySelectorAll('circle[data-animation="testimony-circle"]');
const contentTexts = document.querySelectorAll('.context-text');
const contentImgs = document.querySelectorAll('.context-img');

let index = 0;

function startAnimation(i) {
  // reset all animations
  circles.forEach(c => c.style.animation = "none");
  void circles[i].offsetWidth; // force reflow

  // restart only current
  circles[i].style.animation = "drawCircle 9s ease-out forwards";

  // show only matching content
  contentTexts.forEach((c, j) => {
    if (j === i) {
      c.classList.remove("hidden");
      c.classList.add("pop-in");
    } else {
      c.classList.add("hidden");
      c.classList.remove("pop-in");
    }
  });
  contentImgs.forEach((c, j) => {
    if (j === i) {
      c.classList.remove("hidden");
      c.classList.add("pop-in");
    } else {
      c.classList.add("hidden");
      c.classList.remove("pop-in");
    }
  });
}

circles.forEach((circle, i) => {
  circle.addEventListener("animationend", () => {
    index = (i + 1) % circles.length; // go to next (loop back to 0)
    startAnimation(index);
  });
});

// Testimonial buttons
const nextTestimonialbtn = document.querySelector("#next")
const prevTestimonialbtn = document.querySelector("#prev")

prevTestimonialbtn.addEventListener("click", () => {
    index--
    if(index >= 0){
        startAnimation(index);
    } else {
        index = 3;
        startAnimation(index);
    }
})
nextTestimonialbtn.addEventListener("click", () => {
    index++
    if(index < circles.length){
        startAnimation(index);
    } else {
        index = index % circles.length; // go to next (loop back to 0)
        startAnimation(index);
    }
})

// start first one
startAnimation(index);


//The scroll driven marque animation for the stepper
// // Soln 2:- Does not work as expected[Now works as expected]
const stepperSection = document.querySelector(".get-started");
const stepperList = stepperSection.querySelector(".get-started ul");
const steps = stepperList.querySelectorAll(".get-started ul li");
const progressBars = stepperList.querySelectorAll(".animated");
const stepCircles = stepperList.querySelectorAll(".step-circle"); // the number circles

let inStepper = false;        // whether we’re “trapped” in the stepper
let stepperProgress = 0;      // between 0 and 1
let maxProgress = steps.length - 1; // 0 → 3 (for 4 steps)

// listen for scroll position
window.addEventListener("scroll", () => {
  const rect = stepperSection.getBoundingClientRect();

  // Enter trap zone: section top hits viewport top & section not finished
  if (rect.top <= 0 && rect.bottom > window.innerHeight) {
    inStepper = true;
  }
});

window.addEventListener("wheel", (e) => {
  if (!inStepper) return;

  e.preventDefault(); // stop normal page scroll

  // Convert wheel delta into stepper progress
  stepperProgress += e.deltaY * 0.003; // adjust sensitivity
  stepperProgress = Math.min(Math.max(stepperProgress, 0), maxProgress);

  updateStepper(stepperProgress);

  // Release when finished at the end
  if (stepperProgress >= maxProgress) {
    document.body.style.overflow = "";
    inStepper = false;
  }

  // Release when fully back at start (scrolling up)
  if (stepperProgress <= 0) {
    document.body.style.overflow = "";
    inStepper = false;
  }
}, { passive: false });

// update UI according to progress
function updateStepper(progress) {
  const stepIndex = Math.floor(progress);
  const stepFraction = progress - stepIndex;

  // Translate list horizontally
  const translateX = -(progress * (stepperList.scrollWidth / steps.length));
  stepperList.style.transform = `translateX(${translateX}px)`;

  // Fill bars up to current step
  progressBars.forEach((bar, i) => {
    if (i < stepIndex) {
      bar.style.width = "100%";
    } else if (i === stepIndex) {
      bar.style.width = `${stepFraction * 100}%`;
    } else {
      bar.style.width = "0";
    }
  });
  stepCircles.forEach((circle, i) => {
    if (i < stepIndex) {
      circle.style.color = "#0357ee"
      circle.style.borderColor = "rgba(3, 87, 238, 1.0)"
    } else if (i === stepIndex) {
      circle.style.color = "#0357ee"
      circle.style.borderColor = `rgba(3, 87, 238, ${Math.min(Math.max(stepFraction * 3, 0), 1)})`
      if(i === 3) {
        circle.style.borderColor = "rgba(3, 87, 238, 1.0)"
        circle.style.transition = "all 0.4s"
      }
    } else {
      circle.style.color = "#54668b"
      circle.style.borderColor = "rgba(3, 87, 238, 0)"
    }
    if (i === 0) {
        if (stepFraction === 0) {
          circle.style.color = "#54668b"
      }
    }    
  })
}


// Blog js
// soln 2
const blogSection = document.querySelector(".blog");
const track = blogSection.querySelector(".blog-track");
let items = Array.from(track.querySelectorAll(".blog-links"));
const prevBtn = blogSection.querySelectorAll(".blog-btn")[0];
const nextBtn = blogSection.querySelectorAll(".blog-btn")[1];
const indicators = Array.from(blogSection.querySelectorAll(".blog-indicator"));

// card width (including gap/margin-right)
const itemRect = items[0].getBoundingClientRect();
const gap = 24.8889;
const itemWidth = itemRect.width + gap;

// === Clone items for seamless looping ===
track.append(...items.map(item => item.cloneNode(true))); // clone all to the end
track.prepend(...items.map(item => item.cloneNode(true))); // clone all to the start

// reselect items after cloning
items = Array.from(track.querySelectorAll(".blog-links"));

const originalCount = indicators.length; // real blogs count
let currentIndex = items.length / 3; 
track.style.transform = `translateX(${-itemWidth * currentIndex}px)`;

let isMoving = false;

// === update indicator ===
function updateIndicators() {
  const realIndex = (currentIndex - items.length / 3) % originalCount;
  const normalizedIndex = (realIndex + originalCount) % originalCount; // handle negatives

  indicators.forEach((dot, i) => {
    dot.style.background = i === normalizedIndex ? "#3557ee" : "#3557ee26";
  });
}

// === move function ===
function moveTo(direction) {
  if (isMoving) return; 
  isMoving = true;

  currentIndex += direction;

  track.style.transition = "transform 0.6s ease";
  track.style.transform = `translateX(${-itemWidth * currentIndex}px)`;

  track.addEventListener("transitionend", () => {
    // when we move past the clones, reset instantly without user noticing
    if (currentIndex < items.length / 3) {
      track.style.transition = "none";
      currentIndex = items.length / 3 + (currentIndex % originalCount);
      track.style.transform = `translateX(${-itemWidth * currentIndex}px)`;
    } else if (currentIndex >= items.length - items.length / 3) {
      track.style.transition = "none";
      currentIndex = items.length / 3 + (currentIndex % originalCount);
      track.style.transform = `translateX(${-itemWidth * currentIndex}px)`;
    }

    updateIndicators();
    isMoving = false;
  }, { once: true });
}

// === jump directly to a dot ===
function goTo(index) {
  if (isMoving) return;

  const realIndex = (currentIndex - items.length / 3) % originalCount;
  const diff = index - realIndex;

  // Normalize diff to shortest path (-half..+half range)
  let shortestDiff = diff;
  if (diff > originalCount / 2) shortestDiff -= originalCount;
  if (diff < -originalCount / 2) shortestDiff += originalCount;

  moveTo(shortestDiff);
}


// button events
nextBtn.addEventListener("click", () => moveTo(1));
prevBtn.addEventListener("click", () => moveTo(-1));

// dot click events
indicators.forEach((dot, i) => {
  dot.addEventListener("click", () => goTo(i));
});

// initialize
updateIndicators();
