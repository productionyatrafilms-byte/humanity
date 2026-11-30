(function () {
  const base = "./assets/audio/";
  const files = {
    pop: "pop.mp3",
    swiper: "swiper.mp3",
    topic: "topic.mp3",
    transition: "transistion-click.mp3",
    pranam: "pranam.mp3",
    English: "Eng.mpeg",
    Hindi: "Hin.mpeg",
    Gujrati: "Guj.mpeg",
  };
  const audios = {};
  let cutTimer = null;

  Object.keys(files).forEach((name) => {
    const audio = new Audio(base + files[name]);
    audio.preload = "auto";
    audios[name] = audio;
  });

  function stopAll(except) {
    clearTimeout(cutTimer);
    Object.keys(audios).forEach((key) => {
      if (audios[key] !== except) {
        audios[key].pause();
        audios[key].currentTime = 0;
      }
    });
  }

  /* play one sound (the others stop); `limit` cuts it after that many ms */
  function play(name, limit) {
    const audio = audios[name];
    if (!audio) return null;

    stopAll(audio);
    audio.currentTime = 0;
    audio.play().catch(() => {});

    if (limit) {
      cutTimer = setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
      }, limit);
    }
    return audio;
  }

  /* let the sound be heard, then open the page */
  function goAfter(href, audio, wait) {
    let done = false;
    const go = () => {
      if (!done) {
        done = true;
        window.location.href = href;
      }
    };
    if (audio) audio.addEventListener("ended", go, { once: true });
    setTimeout(go, wait);
  }

  /* for the pages' own "go to another page" code: make the sound, then leave */
  function nav(href, name) {
    const audio = play(name || "pop", name === "topic" ? 1000 : 0);
    goAfter(href, audio, 1000);
  }

  window.SiteSound = { play, goAfter, nav };

  let lastAudio = null;

  /* 1) capture phase: sounds for buttons that do not leave the page by themselves */
  document.addEventListener(
    "click",
    (event) => {
      lastAudio = null;
      const t = event.target;

      /* language radios (E / H / G) */
      const radio = t.closest("#language label");
      if (radio) {
        const input = radio.querySelector("input");
        if (input) play(input.value);
        return;
      }

      /* slide arrows and dots */
      if (t.closest(".nav-arrow-img, .slide-dot")) {
        play("swiper");
        return;
      }

      /* the down arrow on the start screen */
      if (t.closest("#downarrow-btn")) {
        play("transition");
        return;
      }

      /* the back arrow on the menu screen goes back to the start screen */
      if (t.closest("#back-btn")) {
        play("pop");
        return;
      }

      /* side tabs (What is / Result / Practice): 1 second of the topic sound, link opens after */
      if (t.closest("a.page[href]")) {
        lastAudio = play("topic", 1000);
      }
    },
    true,
  );

  /* 2) bubble phase: hold a side-tab link back until its sound has been heard */
  document.addEventListener("click", (event) => {
    if (!lastAudio || event.defaultPrevented) return;
    const link = event.target.closest("a[href]");
    const href = link && link.getAttribute("href");
    if (!href || href === "#") return;
    event.preventDefault();
    goAfter(link.href, lastAudio, 1000);
    lastAudio = null;
  });

  /* the Pranam page plays its sound when it opens */
  if (document.body && document.body.hasAttribute("data-load-sound")) {
    const name = document.body.getAttribute("data-load-sound");
    const audio = audios[name];
    if (audio) {
      audio.play().catch(() => {
        ["click", "keydown", "touchstart"].forEach((type) =>
          document.addEventListener(type, () => play(name), { once: true }),
        );
      });
    }
  }
})();
