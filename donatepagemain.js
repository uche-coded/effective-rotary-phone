



// --------------clickinginput box effect---------------

// const priceBoxes = document.querySelectorAll(".p-o-box");
// const donateInput = document.querySelector(".donate-input-box");

// priceBoxes.forEach((box) => {
//   box.onclick = function () {
//     const clickedValue = box.dataset.value;

//     /* if same amount is already inside input, clear it */
//     if (donateInput.value === clickedValue) {
//       donateInput.value = "";
//       box.classList.remove("active");
//     } 
    
//     /* otherwise put clicked amount inside input */
//     else {
//       donateInput.value = clickedValue;

//       /* remove active class from all boxes first */
//       priceBoxes.forEach((item) => {
//         item.classList.remove("active");
//       });

//       /* add active class to clicked box */
//       box.classList.add("active");
//     }
//   };
// });



// --------------------segemented progress bar section----------------------



// =============================
// ELEMENTS
// =============================
const tipTrack = document.getElementById("tipTrack");
const indicator = document.querySelector(".tip-indicator");
const label = document.querySelector(".tip-label");

const donateInput = document.querySelector(".donate-input-box");
const donateInput2 = document.querySelector(".donate-input-box-2");

const priceBoxes = document.querySelectorAll(".p-o-box");

const resultBox1 = document.querySelector(".round-up-1-result");
const resultBox2 = document.querySelector(".round-up-2-result");
const resultBox3 = document.querySelector(".round-up-3-result");

// =============================
// STATE
// =============================
let selectedPercent = 17.5;
let activeSource = "input1";
let isActive = false;

// =============================
// CREATE SEGMENTS
// =============================
for (let i = 1; i <= 30; i++) {
  const segment = document.createElement("div");
  segment.classList.add("tip-segment");

  if (i % 5 === 0 && i !== 30) {
    segment.classList.add("group-gap");
  }

  segment.addEventListener("click", () => {
    selectedPercent = i;
    activeSource = "input1";
    isActive = true;
    updateUI();
  });

  tipTrack.appendChild(segment);
}

// =============================
// TOTAL
// =============================
function updateTotalResult() {
  const val1 = parseFloat(resultBox1?.textContent.replace(/[^0-9.]/g, "")) || 0;
  const val2 = parseFloat(resultBox2?.textContent.replace(/[^0-9.]/g, "")) || 0;

  if (resultBox3) {
    resultBox3.textContent = `$${(val1 + val2).toFixed(2)}`;
  }
}

// =============================
// MAIN UPDATE
// =============================
function updateUI() {
  const segments = document.querySelectorAll(".tip-segment");
  const whole = Math.floor(selectedPercent);

  segments.forEach((seg, index) => {
    const isFilled = index < whole;

    seg.classList.toggle("active", isFilled);

    if (isFilled && isActive) {
      seg.classList.add("colored");
    } else {
      seg.classList.remove("colored");
    }
  });

  const pos = (selectedPercent / 30) * 100;
  indicator.style.left = pos + "%";
  label.style.left = pos + "%";

  indicator.classList.toggle("active", isActive);

  const input1Value = parseFloat(donateInput?.value) || 0;
  const input2Value = parseFloat(donateInput2?.value) || 0;

  let baseAmount = 0;
  let tipResult = 0;

  if (activeSource === "input2" && input2Value > 0) {
    baseAmount = input2Value;
    tipResult = input2Value;
  } else {
    baseAmount = input1Value;
    tipResult = input1Value * (selectedPercent / 100);
  }

  // round-up-1
  if (resultBox1) {
    resultBox1.textContent = `$${input1Value.toFixed(2)}`;
  }

  // round-up-2
  if (resultBox2) {
    resultBox2.textContent = `$${tipResult.toFixed(2)}`;
  }

  // label
  if (baseAmount > 0) {
    if (activeSource === "input2") {
      label.textContent = `$${baseAmount.toFixed(2)} (100%)`;
    } else {
      label.textContent = `$${tipResult.toFixed(2)} (${selectedPercent}%)`;
    }
  } else {
    label.textContent = `${selectedPercent}%`;
  }

  updateTotalResult();
}

// =============================
// INPUT 1
// =============================
if (donateInput) {
  donateInput.addEventListener("input", () => {
    activeSource = "input1";
    isActive = true;

    // remove active state from boxes if typing manually
    priceBoxes.forEach(b => b.classList.remove("active"));

    updateUI();
  });
}

// =============================
// INPUT 2
// =============================
if (donateInput2) {
  donateInput2.addEventListener("input", () => {
    activeSource = "input2";
    isActive = true;
    updateUI();
  });
}

// =============================
// PRICE BOXES (🔥 FIXED TOGGLE)
// =============================
priceBoxes.forEach((box) => {
  box.onclick = function () {
    const value = box.dataset.value;

    // 🔥 TOGGLE LOGIC
    if (donateInput.value === value) {
      // remove value
      donateInput.value = "";
      box.classList.remove("active");

      isActive = false;
    } else {
      // set value
      donateInput.value = value;

      priceBoxes.forEach(b => b.classList.remove("active"));
      box.classList.add("active");

      isActive = true;
    }

    activeSource = "input1";
    updateUI();
  };
});

// =============================
// INIT
// =============================
updateUI();

// ------------------fragmantin section------------------------



/* main sections */
const mainFragment = document.querySelector(".main-fragmant");
const mainFragmentOne = document.querySelector(".main-fragmant-1");

/* clickable links */
const tipLink = document.querySelector(".tip");
const defaultLink = document.querySelector(".default-a-tag");

/* start state:
   show main-fragmant
   hide main-fragmant-1
*/
mainFragment.style.display = "block";
mainFragmentOne.style.display = "none";

/* click "tip" → show hidden div */
tipLink.addEventListener("click", function (e) {
  e.preventDefault();

  mainFragment.style.display = "none";
  mainFragmentOne.style.display = "block";
});

/* click "default-a-tag" → switch back */
defaultLink.addEventListener("click", function (e) {
  e.preventDefault();

  mainFragmentOne.style.display = "none";
  mainFragment.style.display = "block";
});





// --------------------------------------



