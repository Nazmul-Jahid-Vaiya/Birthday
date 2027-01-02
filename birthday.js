(() => {
  "use strict";

  const scenes = [
    {
      image: "birthday-assets/911176865_18490082392128101_8915389995530829720_n.jpg",
      alt: "One of the birthday brothers taking a moment on the red steps",
      kicker: "Both birthdays, same day",
      title: "A day for\nboth of you.",
      caption: "One shared date. Two remarkable stories. Countless memories still to come.",
      zoom: 1.1, x: -0.5, y: 0.3
    },
    {
      image: "birthday-assets/639539364_18347109493238059_7904247486954304078_n.jpg",
      alt: "A favorite portrait beneath the trees",
      kicker: "The everyday kind of magic",
      title: "Good people.\nGood times.",
      caption: "The two of you bring a little more joy wherever you go.",
      zoom: 1.12, x: 0.5, y: -0.3
    },
    {
      image: "birthday-assets/649242739_18349344850238059_2950897167005069282_n.jpg",
      alt: "A sunny walk through the neighborhood",
      kicker: "A year full of moments",
      title: "Every year\nhas its moments.",
      caption: "Here’s to new stories, shared laughs, and more time together.",
      zoom: 1.08, x: -0.4, y: 0.2
    },
    {
      image: "birthday-assets/862662254_18386433460238059_862812198682905242_n.jpg",
      alt: "A day out by the car and surrounded by green",
      kicker: "Take the scenic route",
      title: "A little road.\nA lot of stories.",
      caption: "May the year ahead bring you both more adventures.",
      zoom: 1.1, x: 0.4, y: -0.2
    },
    {
      image: "birthday-assets/907519681_18390170398238059_4062376013409252517_n.jpg",
      alt: "A day spent wandering through the city",
      kicker: "Somewhere along the way",
      title: "Make room\nfor wonder.",
      caption: "To the memories still waiting around the corner.",
      zoom: 1.12, x: -0.5, y: 0.2
    },
    {
      image: "birthday-assets/957857717_18393763378238059_4835819780184207105_n.jpg",
      alt: "A rooftop pause above the city",
      kicker: "A moment to take it in",
      title: "Look how far\nyou’ve come.",
      caption: "Two journeys, a bond that keeps showing up strong.",
      zoom: 1.1, x: 0.4, y: -0.2
    },
    {
      image: "birthday-assets/958125601_18393763369238059_22369737982640278_n.jpg",
      alt: "A thoughtful portrait beside a brick wall",
      kicker: "The quiet moments count",
      title: "Keep your\nown kind of light.",
      caption: "May you both keep growing into people you’re proud to be.",
      zoom: 1.11, x: -0.3, y: 0.2
    },
    {
      image: "birthday-assets/721152250_18459430729128101_4962721732670969221_n.jpg",
      alt: "A birthday brother in a yellow Brazil football shirt holding a ball",
      kicker: "A little extra birthday energy",
      title: "Aim high.\nHave fun.",
      caption: "May the year ahead bring you both goals to chase and reasons to celebrate.",
      zoom: 1.1, x: 0.4, y: -0.2
    },
    {
      image: "birthday-assets/c182a760-1f83-4357-8819-516b20d04357.jpg",
      alt: "A favorite outdoor memory with a view",
      kicker: "The best memories are shared",
      title: "Brothers by bond.\nFriends for life.",
      caption: "Here’s to a lifetime of stories, laughs, and looking out for each other.",
      zoom: 1.08, x: 0.2, y: -0.2
    },
    {
      image: "birthday-assets/a0a843ed-03c8-4306-8c83-af08e4afbdbd.jpg",
      alt: "Two brothers sharing a laugh on a park swing",
      kicker: "And the story keeps going",
      title: "Happy birthday\nto you both.",
      caption: "One shared day, one wish for both of you: health, laughter, and a year full of good things.",
      bengali: "দুই ভাইয়াকে জন্মদিনের অনেক শুভেচ্ছা",
      zoom: 1.12, x: -0.3, y: 0.2
    }
  ];

  const sceneDuration = 4.7;
  const totalDuration = scenes.length * sceneDuration;
  const screen = document.querySelector("#cinemaScreen");
  const photo = document.querySelector("#screenPhoto");
  const nextPhoto = document.querySelector("#screenPhotoNext");
  const blur = document.querySelector("#screenBlur");
  const copy = document.querySelector("#screenCopy");
  const title = document.querySelector("#sceneTitle");
  const kicker = document.querySelector("#sceneKicker");
  const caption = document.querySelector("#sceneCaption");
  const bengali = document.querySelector("#sceneBengali");
  const counter = document.querySelector("#currentScene");
  const totalScenes = document.querySelector("#totalScenes");
  const detailCaption = document.querySelector("#detailCaption");
  const timeLabel = document.querySelector("#timeLabel");
  const playState = document.querySelector("#playState");
  const playGlyph = document.querySelector("#playGlyph");
  const playToggle = document.querySelector("#playToggle");
  const startButton = document.querySelector("#startButton");
  const timeline = document.querySelector("#timeline");
  const strip = document.querySelector("#memoryStrip");
  const fullscreenButton = document.querySelector("#fullscreenButton");
  const screenStatus = document.querySelector("#screenStatus");
  const celebration = document.querySelector("#celebration");
  const soundtrack = document.querySelector("#filmAudio");

  let sceneIndex = 0;
  let sceneElapsed = 0;
  let playing = false;
  let started = false;
  let finished = false;
  let lastFrame = 0;
  let animationFrame = 0;
  let transitionTimer = 0;
  let imageTransitionToken = 0;
  let activePhoto = photo;

  totalScenes.textContent = String(scenes.length).padStart(2, "0");
  const segments = scenes.map((scene, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "timeline-segment";
    button.setAttribute("aria-label", `Play memory ${index + 1}: ${scene.kicker}`);
    button.setAttribute("aria-current", index === 0 ? "step" : "false");
    button.addEventListener("click", () => jumpTo(index));
    timeline.append(button);
    return button;
  });

  const thumbnails = scenes.map((scene, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "memory-card";
    button.setAttribute("aria-label", `Show memory ${index + 1}: ${scene.kicker}`);
    button.setAttribute("aria-current", index === 0 ? "true" : "false");
    const image = document.createElement("img");
    image.src = scene.image;
    image.alt = "";
    image.loading = index > 3 ? "lazy" : "eager";
    const number = document.createElement("span");
    number.className = "memory-card-number";
    number.textContent = String(index + 1).padStart(2, "0");
    button.append(image, number);
    button.addEventListener("click", () => jumpTo(index));
    strip.append(button);
    return button;
  });

  scenes.slice(1).forEach((scene) => {
    const preload = new Image();
    preload.src = scene.image;
  });

  function formatTime(seconds) {
    const safe = Math.max(0, Math.floor(seconds));
    return `${String(Math.floor(safe / 60)).padStart(2, "0")}:${String(safe % 60).padStart(2, "0")}`;
  }

  function renderProgress() {
    const filmTime = sceneIndex * sceneDuration + sceneElapsed;
    segments.forEach((segment, index) => {
      let progress = 0;
      if (index < sceneIndex) progress = 100;
      else if (index === sceneIndex) progress = Math.min(100, (sceneElapsed / sceneDuration) * 100);
      segment.style.setProperty("--progress", `${progress}%`);
      segment.setAttribute("aria-current", index === sceneIndex ? "step" : "false");
    });
    thumbnails.forEach((thumbnail, index) => thumbnail.setAttribute("aria-current", index === sceneIndex ? "true" : "false"));
    counter.textContent = String(sceneIndex + 1).padStart(2, "0");
    timeLabel.textContent = `${formatTime(filmTime)} / ${formatTime(totalDuration)}`;
  }

  function setSceneCopy(scene) {
    kicker.textContent = scene.kicker;
    title.innerHTML = scene.title.replace(/\n/g, "<br>");
    caption.textContent = scene.caption;
    detailCaption.textContent = scene.caption;
    if (scene.bengali) {
      const heart = document.createElement("span");
      heart.className = "glowing-heart";
      heart.setAttribute("role", "img");
      heart.setAttribute("aria-label", "blue heart");
      heart.textContent = "💙";
      bengali.replaceChildren(document.createTextNode(`${scene.bengali} `), heart);
    } else {
      bengali.replaceChildren();
    }
    bengali.hidden = !scene.bengali;
  }

  function clearCelebration() {
    celebration.classList.remove("is-celebrating");
    celebration.replaceChildren();
  }

  function celebrate() {
    clearCelebration();
    const colors = ["#d7ed76", "#f6d47a", "#efb7a1", "#f2f0e9", "#9bc8bc"];
    for (let index = 0; index < 30; index += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.setProperty("--confetti-color", colors[index % colors.length]);
      piece.style.setProperty("--fall-delay", `${Math.random() * 1.15}s`);
      piece.style.setProperty("--fall-time", `${2.8 + Math.random() * 1.7}s`);
      piece.style.setProperty("--side-drift", `${Math.round(Math.random() * 140 - 70)}px`);
      piece.style.setProperty("--rotation", `${Math.round(Math.random() * 240 - 120)}deg`);
      celebration.append(piece);
    }
    requestAnimationFrame(() => celebration.classList.add("is-celebrating"));
  }

  function showScene(index, animate = true) {
    const scene = scenes[index];
    const outgoing = activePhoto;
    const incoming = outgoing === photo ? nextPhoto : photo;
    const token = ++imageTransitionToken;
    window.clearTimeout(transitionTimer);
    incoming.classList.remove("is-active");
    incoming.classList.add("is-preparing");
    incoming.style.setProperty("--scene-zoom", scene.zoom);
    incoming.style.setProperty("--scene-x", `${scene.x}%`);
    incoming.style.setProperty("--scene-y", `${scene.y}%`);
    incoming.style.objectPosition = scene.position || "center";
    incoming.alt = scene.alt;
    incoming.removeAttribute("aria-hidden");

    const revealPhoto = () => {
      if (token !== imageTransitionToken) return;
      requestAnimationFrame(() => {
        if (token !== imageTransitionToken) return;
        incoming.classList.remove("is-preparing");
        incoming.classList.add("is-active");
        outgoing.classList.remove("is-active");
        outgoing.alt = "";
        outgoing.setAttribute("aria-hidden", "true");
        activePhoto = incoming;
      });
    };

    incoming.onload = revealPhoto;
    incoming.onerror = revealPhoto;
    incoming.src = scene.image;
    if (incoming.complete && incoming.naturalWidth > 0) revealPhoto();

    if (animate) {
      copy.classList.add("is-changing");
      transitionTimer = window.setTimeout(() => {
        if (token !== imageTransitionToken) return;
        blur.src = scene.image;
        setSceneCopy(scene);
        copy.classList.remove("is-changing");
      }, 180);
    } else {
      blur.src = scene.image;
      setSceneCopy(scene);
    }
    renderProgress();
  }

  function setPlaying(next) {
    playing = next;
    started = true;
    finished = false;
    lastFrame = 0;
    screen.classList.toggle("is-playing", playing);
    startButton.classList.add("is-hidden");
    startButton.querySelector(".big-play-icon").textContent = "▶";
    startButton.querySelector("span:last-child").textContent = "Play the film";
    playGlyph.textContent = playing ? "Ⅱ" : "▶";
    playToggle.setAttribute("aria-label", playing ? "Pause film" : "Play film");
    playState.textContent = playing ? "NOW PLAYING" : "PAUSED";
    screenStatus.textContent = playing ? "NOW PLAYING" : "PAUSED";
    if (playing) {
      soundtrack.play().catch(() => {
        playState.textContent = "MUSIC COULD NOT PLAY";
        screenStatus.textContent = "MUSIC UNAVAILABLE";
      });
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(tick);
    } else {
      soundtrack.pause();
      cancelAnimationFrame(animationFrame);
    }
  }

  function tick(timestamp) {
    if (!playing) return;
    if (!lastFrame) lastFrame = timestamp;
    const delta = Math.min((timestamp - lastFrame) / 1000, 0.25);
    lastFrame = timestamp;
    sceneElapsed += delta;
    if (sceneElapsed >= sceneDuration) {
      if (sceneIndex >= scenes.length - 1) {
        sceneElapsed = sceneDuration;
        playing = false;
        finished = true;
        soundtrack.pause();
        screen.classList.remove("is-playing");
        playGlyph.textContent = "↻";
        playToggle.setAttribute("aria-label", "Replay film");
        playState.textContent = "A VERY GOOD YEAR AHEAD";
        screenStatus.textContent = "THE END · HAPPY BIRTHDAY";
        celebrate();
        startButton.classList.remove("is-hidden");
        startButton.setAttribute("aria-label", "Replay birthday film");
        startButton.querySelector(".big-play-icon").textContent = "↻";
        startButton.querySelector("span:last-child").textContent = "Watch again";
        renderProgress();
        return;
      }
      sceneElapsed -= sceneDuration;
      sceneIndex += 1;
      showScene(sceneIndex);
    }
    renderProgress();
    animationFrame = requestAnimationFrame(tick);
  }

  function jumpTo(index) {
    sceneIndex = Math.max(0, Math.min(scenes.length - 1, index));
    sceneElapsed = 0;
    finished = false;
    showScene(sceneIndex);
    if (playing) {
      lastFrame = 0;
    } else {
      started = true;
      screen.classList.remove("is-playing");
      playGlyph.textContent = "▶";
      playToggle.setAttribute("aria-label", "Play film");
      playState.textContent = "PAUSED";
      screenStatus.textContent = "PAUSED";
      startButton.classList.add("is-hidden");
    }
  }

  function beginOrReplay() {
    clearCelebration();
    if (finished) {
      sceneIndex = 0;
      sceneElapsed = 0;
      soundtrack.currentTime = 0;
      showScene(sceneIndex);
    }
    setPlaying(true);
  }

  startButton.addEventListener("click", beginOrReplay);
  playToggle.addEventListener("click", () => {
    if (!started || finished) beginOrReplay();
    else setPlaying(!playing);
  });
  fullscreenButton.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) await document.querySelector("#player").requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      playState.textContent = "FULL SCREEN ISN’T AVAILABLE HERE";
    }
  });
  document.addEventListener("fullscreenchange", () => {
    fullscreenButton.setAttribute("aria-label", document.fullscreenElement ? "Exit full screen" : "Enter full screen");
  });

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName ?? "")) return;
    if (event.code === "Space") {
      event.preventDefault();
      if (!started || finished) beginOrReplay();
      else setPlaying(!playing);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      jumpTo(Math.min(scenes.length - 1, sceneIndex + 1));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      jumpTo(Math.max(0, sceneIndex - 1));
    }
  });

  document.addEventListener("visibilitychange", () => {
    lastFrame = 0;
    if (document.hidden) cancelAnimationFrame(animationFrame);
    else if (playing) animationFrame = requestAnimationFrame(tick);
  });

  renderProgress();
})();
