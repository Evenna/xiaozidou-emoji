const emoji = document.querySelector(".emoji");
const face = document.querySelector(".face");

const gazeClasses = ["look-left", "look-right", "look-up", "peek"];
const emotionClasses = ["emotion-curious", "emotion-happy", "emotion-sleepy", "emotion-angry", "emotion-smirk", "emotion-worried", "emotion-sideeye", "emotion-sweat", "emotion-crying", "emotion-starry", "emotion-stare", "emotion-dazed"];
const expressionClasses = [
  "blinking",
  "opening",
  "soft-squint",
  "boop",
  "shy",
  "laugh",
  "bounce-smile",
  "giggle",
  "giggle-right",
  ...gazeClasses,
];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const params = new URLSearchParams(window.location.search);
const requestedEmotion = params.get("emotion");
const emotion = ["happy", "sleepy", "angry", "smirk", "worried", "sideeye", "sweat", "crying", "starry", "stare", "dazed"].includes(requestedEmotion) ? requestedEmotion : "curious";
const names = {
  curious: "小紫豆·好奇眨眨",
  happy: "小紫豆·嚼嚼嚼",
  sleepy: "小紫豆·困困打盹",
  angry: "小紫豆·生气",
  smirk: "小紫豆·侥幸偷笑",
  worried: "小紫豆·委屈巴巴",
  sideeye: "小紫豆·嫌弃斜眼",
  sweat: "小紫豆·流汗",
  crying: "小紫豆·大哭",
  starry: "小紫豆·星星眼",
  stare: "小紫豆·盯盯看",
  dazed: "小紫豆·半睁眼",
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const random = (min, max) => Math.round(min + Math.random() * (max - min));

function clearExpression() {
  emoji.classList.remove(...expressionClasses);
}

async function blink() {
  emoji.classList.add("blinking");
  await wait(random(70, 95));
  emoji.classList.remove("blinking");
  emoji.classList.add("opening", "boop");
  await wait(random(150, 190));
  emoji.classList.remove("opening", "boop");
}

async function doubleBlink() {
  await blink();
  await wait(random(90, 130));
  await blink();
}

async function gaze() {
  const nextGaze = gazeClasses[random(0, gazeClasses.length - 1)];
  emoji.classList.remove(...gazeClasses);
  emoji.classList.add(nextGaze);

  if (Math.random() > 0.55) {
    emoji.classList.add("shy");
  }

  await wait(random(650, 1400));
  emoji.classList.remove(nextGaze, "shy");
}

async function squint() {
  emoji.classList.add("soft-squint");
  await wait(random(180, 280));
  emoji.classList.remove("soft-squint");
  emoji.classList.add("opening");
  await wait(130);
  emoji.classList.remove("opening");
}

async function laugh() {
  emoji.classList.add("laugh");
  await wait(random(180, 260));
  emoji.classList.remove("laugh");
  emoji.classList.add("bounce-smile");
  await wait(random(110, 160));
  emoji.classList.remove("bounce-smile");
}

async function giggle() {
  emoji.classList.add("giggle");
  await wait(random(80, 120));
  emoji.classList.remove("giggle");
  await wait(random(45, 75));
  emoji.classList.add("giggle-right");
  await wait(random(80, 120));
  emoji.classList.remove("giggle-right");
  await wait(random(60, 100));
  emoji.classList.add("laugh");
  await wait(random(120, 180));
  emoji.classList.remove("laugh");
}

async function performCuriousExpression() {
  const roll = Math.random();

  if (roll < 0.42) {
    await gaze();
  } else if (roll < 0.68) {
    await blink();
  } else if (roll < 0.84) {
    await doubleBlink();
  } else {
    await squint();
  }
}

async function performHappyExpression() {
  const roll = Math.random();

  if (roll < 0.46) {
    await laugh();
  } else if (roll < 0.78) {
    await giggle();
  } else {
    emoji.classList.add("bounce-smile");
    await wait(random(180, 280));
    emoji.classList.remove("bounce-smile");
  }
}

async function expressionLoop() {
  while (!prefersReducedMotion) {
    clearExpression();
    await wait(emotion === "happy" ? random(360, 980) : random(520, 1500));

    if (emotion === "happy") {
      await performHappyExpression();
    } else if (emotion === "sleepy" || emotion === "angry" || emotion === "smirk" || emotion === "worried" || emotion === "sideeye" || emotion === "sweat" || emotion === "crying" || emotion === "starry" || emotion === "stare" || emotion === "dazed") {
      await wait(random(900, 1800));
    } else {
      await performCuriousExpression();
    }
  }
}

if (emoji && face) {
  emoji.classList.remove(...emotionClasses);
  emoji.classList.add(`emotion-${emotion}`);
  document.body.classList.remove(...emotionClasses);
  document.body.classList.add(`emotion-${emotion}`);
  face.setAttribute("viewBox", emotion === "curious" ? "23 320 466 410" : "0 0 466 410");
  emoji.setAttribute("aria-label", names[emotion]);
  document.title = names[emotion];
  if (!prefersReducedMotion) {
    expressionLoop();
  }
}
