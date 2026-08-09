 document.getElementById("y").textContent = new Date().getFullYear();

    (() => {
      const header = document.querySelector(".site-header");
      if (!header) return;

      const SHOW_AT_TOP_PX = 24;
      const HIDE_AFTER_PX = 120;
      const DELTA_PX = 6;

      let lastY = window.scrollY;
      let ticking = false;

      const setHidden = (hidden) => {
        header.classList.toggle("is-hidden", hidden);
      };

      const update = () => {
        ticking = false;
        const y = window.scrollY;

        if (y <= SHOW_AT_TOP_PX) {
          setHidden(false);
          lastY = y;
          return;
        }

        const diff = y - lastY;
        if (Math.abs(diff) < DELTA_PX) return;

        if (diff > 0 && y > HIDE_AFTER_PX) {
          setHidden(true);
        } else {
          setHidden(false);
        }

        lastY = y;
      };

      window.addEventListener(
        "scroll",
        () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(update);
        },
        { passive: true }
      );

      window.addEventListener("resize", () => {
        lastY = window.scrollY;
      });

      setHidden(window.scrollY > HIDE_AFTER_PX);
    })();