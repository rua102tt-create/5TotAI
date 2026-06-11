const buttons = document.querySelectorAll(".nav-button");
const screens = {
  student: document.querySelector("#student-screen"),
  officer: document.querySelector("#officer-screen"),
};

const params = new URLSearchParams(location.search);
const captureScreen = params.get("capture");
if (captureScreen) {
  document.body.classList.add("capture-mode");
}

function showScreen(name) {
  if (!screens[name]) return;

  buttons.forEach((button) => {
    button.classList.toggle("active", button.dataset.screen === name);
  });

  Object.entries(screens).forEach(([key, screen]) => {
    screen.classList.toggle("active", key === name);
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.screen);
    history.replaceState(null, "", `#${button.dataset.screen}`);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "1") {
    showScreen("student");
    history.replaceState(null, "", "#student");
  }
  if (event.key === "2") {
    showScreen("officer");
    history.replaceState(null, "", "#officer");
  }
});

showScreen(captureScreen || location.hash.replace("#", "") || "student");
