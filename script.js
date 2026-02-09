const buttonZone = document.getElementById("button-zone");
const noButton = document.getElementById("no-btn");
const yesButton = document.getElementById("yes-btn");
const celebrationSection = document.getElementById("celebration");
const carouselVideo = document.getElementById("carousel-video");
const prevVideoButton = document.getElementById("prev-video");
const nextVideoButton = document.getElementById("next-video");
const carouselDots = document.getElementById("carousel-dots");
const carouselCounter = document.getElementById("carousel-counter");

const videoSources = [
  "./vday_gif_01.mp4",
  "./vday_gif_02.mp4",
  "./vday_gif_03.mp4",
];
let currentVideoIndex = 0;

const renderCarousel = () => {
  if (!carouselVideo) {
    return;
  }

  carouselVideo.src = videoSources[currentVideoIndex];
  carouselVideo.load();
  carouselVideo.play().catch(() => {});

  if (carouselCounter) {
    carouselCounter.textContent = `Video ${currentVideoIndex + 1} of ${videoSources.length}`;
  }

  if (carouselDots) {
    carouselDots.innerHTML = "";
    videoSources.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className =
        "h-2 w-2 rounded-full transition " +
        (index === currentVideoIndex ? "bg-pink-500" : "bg-pink-200");
      dot.addEventListener("click", () => {
        currentVideoIndex = index;
        renderCarousel();
      });
      dot.setAttribute("aria-label", `Go to video ${index + 1}`);
      carouselDots.appendChild(dot);
    });
  }
};

const goToNextVideo = () => {
  currentVideoIndex = (currentVideoIndex + 1) % videoSources.length;
  renderCarousel();
};

const goToPrevVideo = () => {
  currentVideoIndex =
    (currentVideoIndex - 1 + videoSources.length) % videoSources.length;
  renderCarousel();
};

const moveNoButton = () => {
  const zoneRect = buttonZone.getBoundingClientRect();
  const buttonRect = noButton.getBoundingClientRect();

  const padding = 16;
  const maxLeft = zoneRect.width - buttonRect.width - padding;
  const maxTop = zoneRect.height - buttonRect.height - padding;

  const left = Math.max(
    padding,
    Math.floor(Math.random() * maxLeft)
  );
  const top = Math.max(
    padding,
    Math.floor(Math.random() * maxTop)
  );

  noButton.style.left = `${left}px`;
  noButton.style.top = `${top}px`;
};

noButton.addEventListener("mouseenter", moveNoButton);
noButton.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton();
});

yesButton.addEventListener("click", () => {
  celebrationSection.classList.remove("hidden");
  celebrationSection.scrollIntoView({ behavior: "smooth", block: "start" });
  renderCarousel();
});

if (nextVideoButton) {
  nextVideoButton.addEventListener("click", goToNextVideo);
}

if (prevVideoButton) {
  prevVideoButton.addEventListener("click", goToPrevVideo);
}

if (carouselVideo) {
  renderCarousel();
}
