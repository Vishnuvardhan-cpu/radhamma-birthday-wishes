const stories = [
  {
    image: "images/scene-1.jpg",
    alt: "A warm illustration showing Radhamma caring with a mother's love",
    kicker: "Your care means so much ❤️",
    quote: "You always look after me with so much love. You think about my happiness and make sure I am doing well. Your care makes me feel safe, just like a mother's love.",
    note: "I may not tell you every day, but your care means more to me than words can say.",
    next: "Next little note"
  },
  {
    image: "images/scene-2.jpeg",
    alt: "A dreamy illustration celebrating Radhamma's encouragement and support",
    kicker: "You want to see me do well 🌸",
    quote: "You believe in me and always wish for my success. You encourage me, support me and feel happy when I achieve something. Your blessings give me confidence to move forward.",
    note: "Your support gives me courage to dream big and work hard.",
    next: "Keep reading"
  },
  {
    image: "images/scene-3.jpeg",
    alt: "A cozy illustration of Radhamma lovingly preparing a home-cooked meal",
    kicker: "Love in every meal 🥰",
    quote: "You know what I like and what I need, even before I ask. You lovingly prepare food for me and take care of even the smallest things. These simple acts show how much you love me.",
    note: "Every meal made by you feels special because it comes with so much love.",
    next: "One last thing"
  },
  {
    image: "images/scene-4.jpeg",
    alt: "A joyful illustration celebrating a mother-like bond with Radhamma",
    kicker: "You are a blessing to me ❤️",
    quote: "You have shown me a mother's love through your care, guidance and support. Thank you for always thinking about me and treating me like your own child.",
    note: "Your love and blessings will always be precious to me. I will always wish to see you happy and smiling, Radhamma.",
    next: "Open surprise 🎁"
  }
];

const storyContent = document.getElementById("storyContent");
const stepCount = document.getElementById("stepCount");
const progressFill = document.getElementById("progressFill");
const backButton = document.getElementById("backButton");
const nextButton = document.getElementById("nextButton");
const nextText = document.getElementById("nextText");
const storyDots = document.getElementById("storyDots");
const tapHint = document.getElementById("tapHint");
const confettiLayer = document.getElementById("confettiLayer");

let currentStep = 0;
let isFinal = false;

function animateContent() {
  storyContent.classList.remove("content-refresh");
  void storyContent.offsetWidth;
  storyContent.style.animation = "none";
  requestAnimationFrame(() => {
    storyContent.style.animation = "appear .48s ease both";
  });
}

function updateDots() {
  storyDots.querySelectorAll(".dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === currentStep);
  });
  nextButton.querySelector(".button-arrow").textContent = "→";
}

function renderStory() {
  isFinal = false;
  const story = stories[currentStep];
  storyContent.classList.remove("final-content");
  storyContent.innerHTML = `
    <div class="photo-frame">
      <img alt="" />
      <div class="photo-fallback">
        <span class="fallback-sun">☀</span>
        <span class="fallback-flower">✿</span>
        <span class="fallback-heart">♡</span>
        <span class="fallback-caption">Add your Ghibli-inspired photo</span>
      </div>
      <span class="photo-sticker" aria-hidden="true">made with ♥</span>
    </div>
    <div class="message-area">
      <p class="message-kicker">${story.kicker}</p>
      <div class="quote-mark" aria-hidden="true">“</div>
      <h2>${story.quote}</h2>
      <div class="message-underline" aria-hidden="true"><span></span> ♥ <span></span></div>
      <p class="message-note">${story.note}</p>
    </div>
  `;

  const frame = storyContent.querySelector(".photo-frame");
  const img = storyContent.querySelector("img");
  img.alt = story.alt;
  img.onload = () => frame.classList.add("has-image");
  img.onerror = () => frame.classList.remove("has-image");
  img.src = story.image;
  if (img.complete && img.naturalWidth > 0) frame.classList.add("has-image");

  stepCount.innerHTML = `${String(currentStep + 1).padStart(2, "0")} <i>/</i> 04`;
  progressFill.style.width = `${((currentStep + 1) / stories.length) * 100}%`;
  backButton.disabled = currentStep === 0;
  nextText.textContent = story.next;
  tapHint.textContent = "Tap next to see what else I want to tell you ✨";
  updateDots();
  animateContent();
}

function renderFinal() {
  isFinal = true;
  storyContent.classList.add("final-content");

  const finalPhotos = [
    {
      image: "images/birthday-final.jpg",
      alt: "A warm Ghibli-inspired birthday illustration for Radhamma",
      label: "1",
      symbol: "♡",
      featured: true
    },
    {
      image: "images/birthday-final2.jpeg",
      alt: "A Ghibli-inspired illustration of a caring smile",
      label: "2",
      symbol: "☀"
    },
    {
      image: "images/birthday-gallery-3.jpg",
      alt: "A Ghibli-inspired illustration about support and encouragement",
      label: "3",
      symbol: "✦"
    },
    {
      image: "images/birthday-gallery-4.jpg",
      alt: "A cozy Ghibli-inspired illustration of food made with love",
      label: "4",
      symbol: "♡"
    },
    {
      image: "images/birthday-gallery-5.jpg",
      alt: "A peaceful Ghibli-inspired garden illustration",
      label: "5",
      symbol: "✿"
    },
    {
      image: "images/birthday-gallery-6.jpg",
      alt: "A colourful Ghibli-inspired birthday celebration illustration",
      label: "6",
      symbol: "🎂"
    }
  ];

  const galleryMarkup = finalPhotos.map((photo, index) => `
    <figure class="gallery-photo-card${photo.featured ? " gallery-photo-featured" : ""}">
      <div class="gallery-image-area">
        <img src="${photo.image}" alt="${photo.alt}" loading="eager" />
        <div class="gallery-placeholder" aria-hidden="true">
          <span>${photo.symbol}</span>
          <small>${photo.label}</small>
        </div>
      </div>
      <figcaption>${photo.label}</figcaption>
    </figure>
  `).join("");

  storyContent.innerHTML = `
    <div class="final-gallery-wrap">
      <div class="final-gallery-heading">
        <span>✿</span> Little moments, lots of love <span>✿</span>
      </div>
      <div class="final-gallery" aria-label="Birthday illustration collage">
        ${galleryMarkup}
      </div>
      <p class="gallery-footnote">A little collection of love, just for you 💗</p>
    </div>
    <div class="message-area">
      <p class="message-kicker">Today is all about you 🌷</p>
      <div class="quote-mark" aria-hidden="true">♡</div>
      <h2 class="final-title">Happy Birthday, Radhamma!</h2>
      <p class="message-note">May God bless you with good health, peace and lots of happiness. May your life always be filled with smiles, and may all your dreams come true. You deserve all the good things in this world.</p>
      <p class="message-note">Thank you for caring for me like your own child. I will always be thankful for your love and blessings.</p>
      <p class="final-signoff">With lots of love and respect, always. ❤️</p>
    </div>
  `;

  storyContent.querySelectorAll(".gallery-photo-card img").forEach(img => {
    const card = img.closest(".gallery-photo-card");
    const imageArea = img.closest(".gallery-image-area");

    const showFullPhoto = () => {
      // Match the image frame to the original photo ratio so faces and heads are not cropped.
      if (img.naturalWidth > 0 && img.naturalHeight > 0 && imageArea) {
        imageArea.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
      }
      card.classList.add("has-image");
    };

    img.addEventListener("load", showFullPhoto, { once: true });
    img.addEventListener("error", () => card.classList.remove("has-image"), { once: true });

    if (img.complete && img.naturalWidth > 0) {
      showFullPhoto();
    }
  });

  stepCount.innerHTML = `♥ <i>/</i> ♥`;
  progressFill.style.width = "100%";
  backButton.disabled = false;
  nextText.textContent = "Feel the love again";
  tapHint.textContent = "A little birthday surprise, made with lots of love 💗";
  storyDots.querySelectorAll(".dot").forEach(dot => dot.classList.add("active"));
  nextButton.querySelector(".button-arrow").textContent = "↻";
  animateContent();
  celebrate();
}

function celebrate() {
  const symbols = ["♥", "✿", "♡", "✦"];
  for (let i = 0; i < 28; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-heart";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 1.1}s`;
    piece.style.fontSize = `${13 + Math.random() * 15}px`;
    confettiLayer.appendChild(piece);
    window.setTimeout(() => piece.remove(), 4500);
  }
}

nextButton.addEventListener("click", () => {
  if (isFinal) {
    currentStep = 0;
    renderStory();
    return;
  }

  if (currentStep < stories.length - 1) {
    currentStep += 1;
    renderStory();
  } else {
    renderFinal();
  }
});

backButton.addEventListener("click", () => {
  if (isFinal) {
    currentStep = stories.length - 1;
    renderStory();
  } else if (currentStep > 0) {
    currentStep -= 1;
    renderStory();
  }
});

window.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") nextButton.click();
  if (event.key === "ArrowLeft" && !backButton.disabled) backButton.click();
});

// Start with the first message.
renderStory();
