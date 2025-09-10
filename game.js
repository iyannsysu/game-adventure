const storyElement = document.getElementById("story");
const choicesElement = document.getElementById("choices");

const scenes = {
  start: {
    text: "Kamu terbangun di hutan gelap. Ada jalan ke utara dan timur.",
    choices: [
      { text: "Pergi ke utara", next: "north" },
      { text: "Pergi ke timur", next: "east" },
    ],
  },
  north: {
    text: "Kamu menemukan sungai besar. Ada jembatan yang rapuh.",
    choices: [
      { text: "Lewati jembatan", next: "bridge" },
      { text: "Kembali", next: "start" },
    ],
  },
  east: {
    text: "Kamu bertemu monster! Apa yang kamu lakukan?",
    choices: [
      { text: "Lawan monster", next: "fight" },
      { text: "Lari kembali", next: "start" },
    ],
  },
  bridge: {
    text: "Jembatan runtuh! Kamu jatuh ke sungai. Game Over.",
    choices: [{ text: "Coba lagi", next: "start" }],
  },
  fight: {
    text: "Kamu berhasil mengalahkan monster dan menemukan harta karun! 🎉",
    choices: [{ text: "Main lagi", next: "start" }],
  },
};

function showScene(name) {
  const scene = scenes[name];
  storyElement.textContent = scene.text;
  choicesElement.innerHTML = "";
  scene.choices.forEach(choice => {
    const button = document.createElement("button");
    button.textContent = choice.text;
    button.className = "choice";
    button.onclick = () => showScene(choice.next);
    choicesElement.appendChild(button);
  });
}

showScene("start");
