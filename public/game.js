const petButton = document.getElementById("pet-button");
const petImage = document.getElementById("pet-image");
const points = document.getElementById("points");
const money = document.getElementById("money");
const progress = document.getElementById("xp-progress");
const nextStage = document.getElementById("next-stage");
const errorMessage = document.getElementById("game-error");

let isUpdating = false;

function playClickAnimation() {
  petImage.classList.remove("pet-bounce");
  void petImage.offsetWidth;
  petImage.classList.add("pet-bounce");

  const floatingPoint = document.createElement("span");

  floatingPoint.className = "floating-point";
  floatingPoint.textContent = "+1 Point";
  floatingPoint.setAttribute("aria-hidden", "true");

  petButton.appendChild(floatingPoint);

  setTimeout(() => {
    floatingPoint.remove();
  }, 800);
}

petButton.addEventListener("click", async () => {
  if(isUpdating) return;
  isUpdating = true;

  try {
    const response = await fetch("/game/click", {
      method: "POST",
    });

    if (!response.ok) {
      throw new Error("Could not update pet");
    }

    const data = await response.json();
    playClickAnimation();

    points.textContent = data.points;
    money.textContent = data.money;

    petImage.src = data.stage.sprite;
    petImage.alt = data.stage.id;

    progress.max = data.points + data.remaining;
    progress.value = data.points;

    nextStage.textContent =
      data.remaining === 0
        ? "Fully grown!"
        : `${data.remaining} points until the next stage`;

    errorMessage.textContent = "";
  } catch (err) {
    errorMessage.textContent = err.message;
  } finally {
    isUpdating = false;
  }
});

document.querySelectorAll("[data-post]").forEach((button) => {
  button.addEventListener("click", async () => {
    const response = await fetch(button.dataset.post, { method: "POST" });

    if (response.ok) {
      window.location.reload();
      return;
    }

    const data = await response.json().catch(() => ({}));
    errorMessage.textContent = data.error || "Something went wrong";
  });
});
