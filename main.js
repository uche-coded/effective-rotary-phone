
//-----------left section-1 ---------
// ------------carousel slide---------



    (function () {
  const track = document.querySelector('.reaper-track');
  const slides = Array.from(document.querySelectorAll('.reaper-slide'));
  const prevBtn = document.querySelector('.reaper-prev');
  const nextBtn = document.querySelector('.reaper-next');
  const indicatorsWrap = document.querySelector('.reaper-indicators');

  let index = 0;
  const total = slides.length;

  // create indicators
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'reaper-dot';
    if (i === 0) dot.classList.add('reaper-active');
    dot.addEventListener('click', () => moveTo(i));
    indicatorsWrap.appendChild(dot);
  });

  const dots = indicatorsWrap.querySelectorAll('.reaper-dot');

  function updateSlide() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(d => d.classList.remove('reaper-active'));
    dots[index].classList.add('reaper-active');
  }

  function moveTo(i) {
    index = (i + total) % total;
    updateSlide();
  }

  prevBtn.addEventListener('click', () => moveTo(index - 1));
  nextBtn.addEventListener('click', () => moveTo(index + 1));
})();




// -------------------responsive image slide-------------------





// --------donation protected button----------

          (function () {
      const btn = document.getElementById("donationPopupBtn");
      const overlay = document.getElementById("donationOverlay");
      const modal = document.getElementById("donationModal");
      const close = document.getElementById("donationClose");

      function openModal() {
        overlay.classList.add("active");
      }

      function closeModal() {
        overlay.classList.remove("active");
      }

      btn.addEventListener("click", openModal);
      close.addEventListener("click", closeModal);

      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal();
      });

      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
      });
    })();

    

    
// -------left section-2-------------
//----------text expand---------------

 
    const section = document.getElementById("section2");
    const readMore = section.querySelector(".read-more");

    readMore.addEventListener("click", function (e) {
      e.preventDefault();
      section.classList.add("expanded"); // expand only once
    });


    // -------left section-3 -------------
    //---------emoji's section -------
  

    const EMOJIS = ["💚","💐","🙏","❤️‍🩹","👏","✨"];
const reactions = Object.fromEntries(EMOJIS.map(e => [e, []]));
let currentEmoji = null;

const iconBtn = document.getElementById('iconBtn');
const popup = document.getElementById('popup');
const staticWrap = document.getElementById('staticEmojis');
const totalBadge = document.getElementById('totalBadge');

const overlay = document.getElementById('overlay');
const formModal = document.getElementById('formModal');
const chosenEmojiEl = document.getElementById('chosenEmoji');
const emailInput = document.getElementById('email');
const continueBtn = document.getElementById('continueBtn');
const closeForm = document.getElementById('closeForm');

const listModal = document.getElementById('listModal');
const listEmojiEl = document.getElementById('listEmoji');
const namesEl = document.getElementById('names');
const closeList = document.getElementById('closeList');

function buildUI(){
  // static emojis
  EMOJIS.forEach(emo=>{
    const span=document.createElement('span');
    span.className='emoji-btn';
    span.textContent=emo;
    span.addEventListener('click',()=>openList(emo));
    staticWrap.insertBefore(span, totalBadge);
  });
  // popup emojis
  EMOJIS.forEach(emo=>{
    const p=document.createElement('span');
    p.className='emoji-btn';
    p.textContent=emo;
    p.addEventListener('click',()=>openForm(emo));
    popup.appendChild(p);
  });
}
buildUI();

iconBtn.addEventListener('click', ()=>{
  popup.classList.toggle('active');
});

function openForm(emo){
  currentEmoji = emo;
  chosenEmojiEl.textContent = emo;
  showModal(formModal);
  popup.classList.remove('active');
  emailInput.value = '';
  setTimeout(()=>emailInput.focus(), 50);
}

function openList(emo){
  listEmojiEl.textContent = emo;
  fillList(emo);
  showModal(listModal);
}

function fillList(emo){
  const arr = reactions[emo];
  namesEl.innerHTML = arr.length
    ? arr.map((email,i)=>`<li>${i+1}. ${email}</li>`).join('')
    : '<li>No one has completed this action yet.</li>';
}

continueBtn.addEventListener('click', ()=>{
  const email = emailInput.value.trim();
  if(!email){
    emailInput.reportValidity();
    return;
  }
  if(currentEmoji){
    reactions[currentEmoji].push(email);
    updateTotal();
  }
  closeAll();
});

function updateTotal(){
  const total = EMOJIS.reduce((sum,emo)=> sum + reactions[emo].length, 0);
  totalBadge.textContent = total;
}

function showModal(which){
  overlay.classList.add('active');
  formModal.classList.add('hidden');
  listModal.classList.add('hidden');
  which.classList.remove('hidden');
  requestAnimationFrame(()=> which.classList.add('show'));
}

function closeAll(){
  overlay.classList.remove('active');
  formModal.classList.remove('show');
  listModal.classList.remove('show');
  setTimeout(()=>{
    formModal.classList.add('hidden');
    listModal.classList.add('hidden');
  }, 300);
}

closeForm.addEventListener('click', closeAll);
closeList.addEventListener('click', closeAll);
overlay.addEventListener('click', (e)=>{
  if(e.target === overlay) closeAll();
});

document.addEventListener('click', (e)=>{
  const bar = document.getElementById('bar');
  if(!bar.contains(e.target)){
    popup.classList.remove('active');
  }
});







// ---------static right scroll effect-------------


// ===== Scroll Feature: Active only on large screens (≥1024px) =====
(function () {
  const main = document.querySelector('.main');
  const left = document.querySelector('.left');
  const right = document.querySelector('.right');
  if (!main || !left || !right) return;

  let placeholder = null;
  let ticking = false;
  let scrollActive = false; // track whether scroll effect runs

  let originalLeft = 0;
  let originalWidth = 0;

  function createPlaceholderIfNeeded() {
    if (placeholder) return;
    placeholder = document.createElement('div');
    placeholder.className = 'right-placeholder';
    const rect = right.getBoundingClientRect();
    originalLeft = rect.left + window.scrollX;
    originalWidth = rect.width;
    placeholder.style.width = `${originalWidth}px`;
    placeholder.style.height = `${right.offsetHeight}px`;
    placeholder.style.display = 'block';
    placeholder.style.visibility = 'hidden';
    right.parentNode.insertBefore(placeholder, right);
  }

  function removePlaceholder() {
    if (placeholder) {
      placeholder.remove();
      placeholder = null;
    }
  }

  function resetRightToFlow() {
    removePlaceholder();
    right.style.position = '';
    right.style.top = '';
    right.style.left = '';
    right.style.width = '';
    right.style.bottom = '';
    right.style.zIndex = '';
    right.style.margin = '';
  }

  function stickRightFixed() {
    createPlaceholderIfNeeded();
    right.style.position = 'fixed';
    right.style.top = '0px';
    right.style.left = `${originalLeft}px`;
    right.style.width = `${originalWidth}px`;
    right.style.zIndex = '50';
  }

  function pinRightAbsolute(absoluteTopFromMain) {
    createPlaceholderIfNeeded();
    right.style.position = 'absolute';
    right.style.top = `${absoluteTopFromMain}px`;
    right.style.left = `${originalLeft - main.getBoundingClientRect().left}px`;
    right.style.width = `${originalWidth}px`;
  }

  function onScrollTick() {
    if (!scrollActive) return; // stop logic when inactive

    const scrollY = window.scrollY || window.pageYOffset;
    const mainRect = main.getBoundingClientRect();
    const mainTopGlobal = mainRect.top + scrollY;
    const leftRect = left.getBoundingClientRect();
    const leftBottomGlobal = leftRect.bottom + scrollY;
    const rightHeight = right.offsetHeight;

    const fixStart = mainTopGlobal;
    const fixEnd = leftBottomGlobal - rightHeight;

    if (scrollY < fixStart) resetRightToFlow();
    else if (scrollY >= fixStart && scrollY < fixEnd) stickRightFixed();
    else {
      const absoluteTopFromMain = Math.max(0, fixEnd - mainTopGlobal);
      pinRightAbsolute(absoluteTopFromMain);
    }
  }

  function scheduleScroll() {
    if (!scrollActive) return;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        onScrollTick();
        ticking = false;
      });
    }
  }

  function handleResize() {
    const screenWidth = window.innerWidth;

    // 👇 Disable scroll completely below 1024px
    if (screenWidth < 1024) {
      scrollActive = false;
      resetRightToFlow();
      right.style.display = ''; // respect CSS media query (hide via CSS)
      return;
    }

    // Enable scroll for desktop only
    scrollActive = true;
    right.style.display = ''; // ensure visible
    onScrollTick();
  }

  window.addEventListener('load', handleResize);
  window.addEventListener('resize', handleResize);
  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('touchmove', scheduleScroll, { passive: true });
})();






// --------right section progress bar-----------

 // --------circular progress bar---------

 document.querySelectorAll('.circle-bar').forEach((bar) => {
  const circle = bar.querySelector('.progress-bar');
  const text = bar.querySelector('.percent-text');
  const radius = circle.getAttribute('r');
  const circumference = 2 * Math.PI * radius;
  const targetPercent = 1; // set your value here (0–100)

  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference;

  // Animate circle
  setTimeout(() => {
    const offset = circumference - (targetPercent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  }, 100);

  // Animate number
  let current = 0;
  const duration = 2000;
  const stepTime = Math.max(Math.floor(duration / targetPercent), 20);

  const counter = setInterval(() => {
    current++;
    text.textContent = current + "%";
    if (current >= targetPercent) {
      clearInterval(counter);
    }
  }, stepTime);
});

     





// --------------post-main final section--------------

// --------more resources dropdown button----------


// Ensure DOM is loaded (your script is at the end of body, but this is safe)
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.m-r-btn');
  const panel = document.querySelector('.more-res-content');
  const arrow = document.querySelector('.dropped-arrow');

  if (!btn || !panel) {
    // nothing to do if markup doesn't match
    console.warn('Toggle: missing .m-r-btn or .more-res-content element');
    return;
  }

  // initialize accessibility attributes
  btn.setAttribute('aria-expanded', 'false');
  if (panel.hasAttribute('aria-hidden') === false) {
    panel.setAttribute('aria-hidden', 'true');
  }

  function openPanel() {
    // set explicit height to animate from 0 -> content height
    const fullHeight = panel.scrollHeight;
    panel.style.maxHeight = fullHeight + 'px';
    panel.classList.add('open');

    btn.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-hidden', 'false');
  }

  function closePanel() {
    // animate back to 0
    panel.style.maxHeight = '0';
    panel.classList.remove('open');

    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    panel.setAttribute('aria-hidden', 'true');
  }

  btn.addEventListener('click', () => {
    const isOpen = btn.classList.contains('open');
    if (isOpen) {
      closePanel();
    } else {
      openPanel();
    }
  });

  // Optional: when the panel's contents change (images load, fonts render), update maxHeight
  // so open state still fully reveals content.
  const resizeObserver = new ResizeObserver(() => {
    if (btn.classList.contains('open')) {
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
  resizeObserver.observe(panel);

  // Optional: when transition ends and it's open, remove inline maxHeight so future content
  // that grows won't be constrained (but we keep it here to be safe).
  panel.addEventListener('transitionend', (e) => {
    if (e.propertyName === 'max-height' && btn.classList.contains('open')) {
      // keep the inline maxHeight to avoid jump on close; comment this out if you prefer removing:
      // panel.style.maxHeight = panel.scrollHeight + 'px';
      // (we're leaving it as-is so toggle stays stable)
    }
  });
});




// -------hamburger------

document.addEventListener("DOMContentLoaded", function () {

  const hamburger = document.querySelector(".hamburger");
  const sideMenu = document.querySelector(".side-menu");
  const blurOverlay = document.querySelector(".blur-overlay");
  const closeBtn = document.querySelector(".close-menu");

  function openMenu() {
    sideMenu.classList.add("active");
    blurOverlay.classList.add("active");
    document.body.classList.add("menu-open");
  }

  function closeMenu() {
    sideMenu.classList.remove("active");
    blurOverlay.classList.remove("active");
    document.body.classList.remove("menu-open");
  }

  hamburger.addEventListener("click", openMenu);
  closeBtn.addEventListener("click", closeMenu);
  blurOverlay.addEventListener("click", closeMenu);

});


// ----------------1025 px screen size slide-------------


const track = document.querySelector(".harvest-track");
const slides = document.querySelectorAll(".harvest-slide");
const indicatorsContainer = document.querySelector(".harvest-indicators");
const prevBtn = document.querySelector(".harvest-prev");
const nextBtn = document.querySelector(".harvest-next");

let currentIndex = 0;
const totalSlides = slides.length;
let isAnimating = false; // lock to prevent double swipe

/* ---------------- CREATE INDICATORS ---------------- */
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  dot.dataset.index = i;
  indicatorsContainer.appendChild(dot);

  dot.addEventListener("click", () => {
    if (isAnimating) return;
    goToSlide(i);
  });
}

const dots = document.querySelectorAll(".dot");

/* ---------------- UPDATE INDICATORS ---------------- */
function updateIndicators() {
  dots.forEach(dot => {
    dot.className = "dot";
    dot.style.display = "none";
  });

  const start = Math.max(0, currentIndex - 2);
  const end = Math.min(totalSlides - 1, currentIndex + 2);

  for (let i = start; i <= end; i++) {
    dots[i].style.display = "block";

    if (i === currentIndex) {
      dots[i].classList.add("active");
    } else if (Math.abs(i - currentIndex) === 1) {
      dots[i].classList.add("medium");
    }
  }
}

/* ---------------- GO TO SLIDE ---------------- */
function goToSlide(index) {
  if (isAnimating) return;

  currentIndex = index;
  isAnimating = true;

  track.style.transition = "transform 0.45s ease";
  track.style.transform = `translateX(-${index * 100}%)`;

  updateIndicators();

  // unlock after transition completes
  track.addEventListener("transitionend", () => {
    isAnimating = false;
  }, { once: true });
}

/* ---------------- ARROWS ---------------- */
nextBtn.addEventListener("click", () => {
  if (currentIndex < totalSlides - 1) {
    goToSlide(currentIndex + 1);
  }
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    goToSlide(currentIndex - 1);
  }
});

/* ---------------- SIMPLE SWIPE / TAP ---------------- */
let pointerStartX = 0;
let pointerEndX = 0;
const swipeThreshold = 30; // small threshold for trackpad/quick swipe

function handleSwipe() {
  const diff = pointerStartX - pointerEndX;

  if (diff > swipeThreshold && currentIndex < totalSlides - 1) {
    goToSlide(currentIndex + 1);
  }

  if (diff < -swipeThreshold && currentIndex > 0) {
    goToSlide(currentIndex - 1);
  }
}

/* ---------------- POINTER EVENTS ---------------- */
track.addEventListener("pointerdown", (e) => {
  if (isAnimating) return;
  pointerStartX = e.clientX;
});

track.addEventListener("pointerup", (e) => {
  if (isAnimating) return;
  pointerEndX = e.clientX;
  handleSwipe();
});

/* ---------------- TOUCH EVENTS ---------------- */
track.addEventListener("touchstart", (e) => {
  if (isAnimating) return;
  pointerStartX = e.touches[0].clientX;
});

track.addEventListener("touchend", (e) => {
  if (isAnimating) return;
  pointerEndX = e.changedTouches[0].clientX;
  handleSwipe();
});

/* ---------------- INIT ---------------- */
updateIndicators();




// ----------------768 px screen size slide-------------

(function () {

  const mediaTrack = document.querySelector(".media-track");
  const mediaSlides = document.querySelectorAll(".media-slide");
  const mediaIndicatorsContainer = document.querySelector(".media-indicators");

  if (!mediaTrack) return; // safety check

  let mediaCurrentIndex = 0;
  const mediaTotalSlides = mediaSlides.length;
  let mediaIsAnimating = false;

  /* CREATE INDICATORS */
  for (let i = 0; i < mediaTotalSlides; i++) {
    const mediaDot = document.createElement("div");
    mediaDot.classList.add("media-dot");
    mediaDot.dataset.index = i;
    mediaIndicatorsContainer.appendChild(mediaDot);

    mediaDot.addEventListener("click", () => {
      if (mediaIsAnimating) return;
      mediaGoToSlide(i);
    });
  }

  const mediaDots = document.querySelectorAll(".media-dot");

  /* UPDATE INDICATORS */
  function mediaUpdateIndicators() {
    mediaDots.forEach(dot => {
      dot.className = "media-dot";
      dot.style.display = "none";
    });

    // Determine number of visible dots
    let maxVisibleDots = 5; // default for small screens
    if (window.innerWidth > 769) {
      // desktop / bigger screens fallback: show ±2
      maxVisibleDots = 5; // optional: keep current logic
    }

    const half = Math.floor(maxVisibleDots / 2);
    let start = Math.max(0, mediaCurrentIndex - half);
    let end = Math.min(mediaTotalSlides - 1, start + maxVisibleDots - 1);

    // adjust start if we hit the end
    start = Math.max(0, end - maxVisibleDots + 1);

    for (let i = start; i <= end; i++) {
      mediaDots[i].style.display = "block";

      if (i === mediaCurrentIndex) {
        mediaDots[i].classList.add("active");
      } else if (Math.abs(i - mediaCurrentIndex) === 1) {
        mediaDots[i].classList.add("medium");
      }
    }
  }

  /* GO TO SLIDE */
  function mediaGoToSlide(index) {
    if (mediaIsAnimating) return;

    mediaCurrentIndex = index;
    mediaIsAnimating = true;

    mediaTrack.style.transition = "transform 0.45s ease";
    mediaTrack.style.transform = `translateX(-${index * 100}%)`;

    mediaUpdateIndicators();

    mediaTrack.addEventListener("transitionend", () => {
      mediaIsAnimating = false;
    }, { once: true });
  }

  /* SWIPE SUPPORT */
  let mediaPointerStartX = 0;
  let mediaPointerEndX = 0;
  const mediaSwipeThreshold = 30;

  function mediaHandleSwipe() {
    const diff = mediaPointerStartX - mediaPointerEndX;

    if (diff > mediaSwipeThreshold && mediaCurrentIndex < mediaTotalSlides - 1) {
      mediaGoToSlide(mediaCurrentIndex + 1);
    }

    if (diff < -mediaSwipeThreshold && mediaCurrentIndex > 0) {
      mediaGoToSlide(mediaCurrentIndex - 1);
    }
  }

  mediaTrack.addEventListener("pointerdown", (e) => {
    if (mediaIsAnimating) return;
    mediaPointerStartX = e.clientX;
  });

  mediaTrack.addEventListener("pointerup", (e) => {
    if (mediaIsAnimating) return;
    mediaPointerEndX = e.clientX;
    mediaHandleSwipe();
  });

  mediaTrack.addEventListener("touchstart", (e) => {
    if (mediaIsAnimating) return;
    mediaPointerStartX = e.touches[0].clientX;
  });

  mediaTrack.addEventListener("touchend", (e) => {
    if (mediaIsAnimating) return;
    mediaPointerEndX = e.changedTouches[0].clientX;
    mediaHandleSwipe();
  });

  /* INIT */
  mediaUpdateIndicators();

  /* OPTIONAL: update on resize */
  window.addEventListener("resize", mediaUpdateIndicators);

})();



// -------tap toggle effect----------

(function () {

  const mediaSlider = document.querySelector(".media-slider");
  if (!mediaSlider) return;

  let overlayVisible = true;
  let tapStartX = 0;
  let tapStartY = 0;
  let tapMoved = false;

  // Detect tap vs swipe
  mediaSlider.addEventListener("touchstart", (e) => {
    tapMoved = false;
    tapStartX = e.touches[0].clientX;
    tapStartY = e.touches[0].clientY;
  });

  mediaSlider.addEventListener("touchmove", (e) => {
    const moveX = e.touches[0].clientX;
    const moveY = e.touches[0].clientY;

    if (Math.abs(moveX - tapStartX) > 10 || Math.abs(moveY - tapStartY) > 10) {
      tapMoved = true; // it’s a swipe, not a tap
    }
  });

  mediaSlider.addEventListener("touchend", () => {
    if (!tapMoved) {
      toggleOverlay();
    }
  });

  // Desktop click support
  mediaSlider.addEventListener("click", (e) => {
    if (e.pointerType === "mouse") {
      toggleOverlay();
    }
  });

  function toggleOverlay() {
    overlayVisible = !overlayVisible;
    mediaSlider.classList.toggle("overlay-hidden");
  }

})();



// -----------respoinsive progress bar-------------


// -------- Circular Progress Bars --------
document.querySelectorAll('.progress-circle').forEach((circleWrapper) => {
  const circle = circleWrapper.querySelector('.progress-fill');
  const text = circleWrapper.querySelector('.progress-text');
  const radius = circle.getAttribute('r');
  const circumference = 2 * Math.PI * radius;
  const targetPercent = 1; // set your value here (0–100)

  // Setup circle
  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference;

  // Animate circle
  setTimeout(() => {
    const offset = circumference - (targetPercent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  }, 100);

  // Animate number
  let current = 0;
  const duration = 2000;
  const stepTime = Math.max(Math.floor(duration / targetPercent), 20);

  const counter = setInterval(() => {
    current++;
    text.textContent = current + "%";
    if (current >= targetPercent) {
      clearInterval(counter);
    }
  }, stepTime);
});




// ------------text expand section responsive------------

//----------text expand---------------

const storySection = document.getElementById("storyExpand");
const readButton = storySection.querySelector(".story-read-btn");

readButton.addEventListener("click", function (e) {
  e.preventDefault();
  storySection.classList.add("story-open");
});



// --------------emoji display ----------------




const RS_EMOJIS = ["💚","💐","🙏","❤️‍🩹","👏","✨"];

const rsStorage = Object.fromEntries(RS_EMOJIS.map(e => [e, []]));
let rsCurrentEmoji = null;

const rsReactBtn = document.getElementById('rsReactBtn');
const rsPopup = document.getElementById('rsPopup');
const rsStaticWrap = document.getElementById('rsStaticEmojis');
const rsTotalBadge = document.getElementById('rsTotalBadge');

const rsOverlay = document.getElementById('rsOverlay');
const rsFormModal = document.getElementById('rsFormModal');
const rsChosenEmoji = document.getElementById('rsChosenEmoji');
const rsEmailInput = document.getElementById('rsEmail');
const rsContinueBtn = document.getElementById('rsContinueBtn');
const rsCloseForm = document.getElementById('rsCloseForm');

const rsListModal = document.getElementById('rsListModal');
const rsListEmoji = document.getElementById('rsListEmoji');
const rsNames = document.getElementById('rsNames');
const rsCloseList = document.getElementById('rsCloseList');

function rsBuildInterface(){

RS_EMOJIS.forEach(emoji=>{
const span=document.createElement('span');
span.className='rs-emoji-btn';
span.textContent=emoji;
span.addEventListener('click',()=>rsOpenList(emoji));
rsStaticWrap.insertBefore(span,rsTotalBadge);
});

RS_EMOJIS.forEach(emoji=>{
const span=document.createElement('span');
span.className='rs-emoji-btn';
span.textContent=emoji;
span.addEventListener('click',()=>rsOpenForm(emoji));
rsPopup.appendChild(span);
});

}

rsBuildInterface();

rsReactBtn.addEventListener('click',()=>{
rsPopup.classList.toggle('active');
});

function rsOpenForm(emoji){

rsCurrentEmoji = emoji;

rsChosenEmoji.textContent = emoji;

rsShowModal(rsFormModal);

rsPopup.classList.remove('active');

rsEmailInput.value='';

setTimeout(()=>rsEmailInput.focus(),50);

}

function rsOpenList(emoji){

rsListEmoji.textContent = emoji;

rsFillList(emoji);

rsShowModal(rsListModal);

}

function rsFillList(emoji){

const arr = rsStorage[emoji];

rsNames.innerHTML = arr.length
? arr.map((email,i)=>`<li>${i+1}. ${email}</li>`).join('')
: '<li>No one has completed this action yet.</li>';

}

rsContinueBtn.addEventListener('click',()=>{

const email = rsEmailInput.value.trim();

if(!email){
rsEmailInput.reportValidity();
return;
}

if(rsCurrentEmoji){
rsStorage[rsCurrentEmoji].push(email);
rsUpdateCounter();
}

rsCloseAll();

});

function rsUpdateCounter(){

const total = RS_EMOJIS.reduce((sum,e)=> sum + rsStorage[e].length,0);

rsTotalBadge.textContent = total;

}

function rsShowModal(modal){

rsOverlay.classList.add('active');

rsFormModal.classList.add('rs-hidden');
rsListModal.classList.add('rs-hidden');

modal.classList.remove('rs-hidden');

requestAnimationFrame(()=> modal.classList.add('rs-show'));

}

function rsCloseAll(){

rsOverlay.classList.remove('active');

rsFormModal.classList.remove('rs-show');
rsListModal.classList.remove('rs-show');

setTimeout(()=>{

rsFormModal.classList.add('rs-hidden');
rsListModal.classList.add('rs-hidden');

},300);

}

rsCloseForm.addEventListener('click',rsCloseAll);
rsCloseList.addEventListener('click',rsCloseAll);

rsOverlay.addEventListener('click',(e)=>{
if(e.target===rsOverlay) rsCloseAll();
});

document.addEventListener('click',(e)=>{

const rsBar=document.getElementById('rsBar');

if(!rsBar.contains(e.target)){
rsPopup.classList.remove('active');
}

});



// --------------emoji display ends------------ 




// -------------green background dropdown-----------




// --------------- res green screen dropdown ----------------


document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".last-green-background-section");
  const button = section.querySelector(".green-bg-dropdown-btn");

  button.addEventListener("click", (e) => {
    e.stopPropagation();
    section.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!section.contains(e.target)) {
      section.classList.remove("active");
    }
  });
});


// ----------------769px fixed div effect-------------------




const totalDonate = document.querySelector(".total-donate");
const fixedDonate = document.querySelector(".total-donate-fixed");

// Only run on 769px and below
function isMobile() {
  return window.innerWidth <= 769;
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (!isMobile()) return;

      // If NOT visible at all → show fixed
      if (!entry.isIntersecting) {
        fixedDonate.classList.add("show");
      } else {
        fixedDonate.classList.remove("show");
      }
    });
  },
  {
    threshold: 0 // triggers when it leaves viewport
  }
);

observer.observe(totalDonate);








