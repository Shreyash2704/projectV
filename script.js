const buttonZone = document.getElementById("button-zone");
const noButton = document.getElementById("no-btn");
const yesButton = document.getElementById("yes-btn");
const celebrationSection = document.getElementById("celebration");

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
});
