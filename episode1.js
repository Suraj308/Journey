let currentScene = null;
let flowData = {};
let bgmAudio = null;
let sfxAudio = null;
let monologueAudio = null;

// Fetch the flow.json
async function loadFlow() {
  const response = await fetch('Data/flow.json');
  flowData = await response.json();
  loadScene("scene1");
}

function loadScene(sceneId) {
  currentScene = flowData[sceneId];
  if (!currentScene) return;

  // Update scene image
  const sceneImg = document.getElementById('scene-image');
  sceneImg.src = currentScene.image;
  sceneImg.classList.add("fade-in");

  // Update monologue text
  const monologueBox = document.getElementById('monologue');
  monologueBox.classList.remove("show");
  monologueBox.innerText = currentScene.monologue || "";
  setTimeout(() => {
    if (currentScene.monologue) monologueBox.classList.add("show");
  }, 500);

  // Stop and play new music
  if (bgmAudio) {
    bgmAudio.pause();
    bgmAudio.currentTime = 0;
  }
  if (currentScene.music) {
    bgmAudio = new Audio(currentScene.music);
    bgmAudio.loop = true;
    bgmAudio.volume = 0.4;
    bgmAudio.play();
  }

  // Stop SFX and play new one
  if (sfxAudio) {
    sfxAudio.pause();
    sfxAudio.currentTime = 0;
  }
  if (currentScene.sfx) {
    sfxAudio = new Audio(currentScene.sfx);
    sfxAudio.volume = 0.7;
    sfxAudio.play();
  }

  // Stop previous voice & play monologue
  if (monologueAudio) {
    monologueAudio.pause();
    monologueAudio.currentTime = 0;
  }
  if (currentScene.audio) {
    monologueAudio = new Audio(currentScene.audio);
    monologueAudio.volume = 1;
    monologueAudio.play();
  }

  // Remove old clickable areas
  const existingAreas = document.querySelectorAll('.clickable');
  existingAreas.forEach(el => el.remove());

  // Create new clickable areas
  if (currentScene.choices) {
    currentScene.choices.forEach(choice => {
      const area = document.createElement('div');
      area.className = 'clickable';
      area.style.left = `${choice.area.x}px`;
      area.style.top = `${choice.area.y}px`;
      area.style.width = `${choice.area.width}px`;
      area.style.height = `${choice.area.height}px`;
      area.title = choice.action || "Continue";

      area.addEventListener('click', () => {
        // Log choice
        if (choice.trait) {
          let path = JSON.parse(localStorage.getItem("playerPath")) || [];
          path.push(choice.trait);
          localStorage.setItem("playerPath", JSON.stringify(path));
        }

        // Transition to next
        sceneImg.classList.remove("fade-in");
        sceneImg.classList.add("fade-out");
        setTimeout(() => {
          loadScene(choice.goto);
        }, 1000);
      });

      document.getElementById('scene-container').appendChild(area);
    });
  }
}

// Start
window.addEventListener("DOMContentLoaded", loadFlow);
