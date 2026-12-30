// WATCH VIDEO button: shows only on its own slide (data-slide, 1 = first) and plays data-video in a pop-up.
// The pop-up video stays preload="none" until the button is clicked.
function bindWatchVideo(swiper) {
    var button = document.querySelector(".watch-btn");
    if (!button) {
        return;
    }

    var modal = document.createElement("div");
    modal.className = "video-modal";
    modal.innerHTML =
        '<div class="video-modal-box">' +
        '<video class="video-modal-player" controls controlsList="nodownload" disablepictureinpicture playsinline preload="none"></video>' +
        '<button class="video-modal-close" type="button" aria-label="Close">&#10005;</button>' +
        "</div>";
    document.body.appendChild(modal);

    var player = modal.querySelector("video");
    player.src = button.getAttribute("data-video");
    // no right-click menu, so "Save video as" is not offered either
    player.addEventListener("contextmenu", function (event) {
        event.preventDefault();
    });

    function slideVideo() {
        return swiper.slides[swiper.activeIndex].querySelector("video");
    }

    function sync() {
        var show = swiper.activeIndex === Number(button.getAttribute("data-slide")) - 1;
        button.classList.toggle("is-off", !show);
    }

    function open() {
        if (slideVideo()) {
            slideVideo().pause();
        }
        swiper.keyboard.disable();
        modal.classList.add("is-open");
        player.preload = "auto";
        var attempt = player.play();
        if (attempt !== undefined) {
            attempt.catch(function () { });
        }
    }

    function close() {
        player.pause();
        player.currentTime = 0;
        player.preload = "none";
        modal.classList.remove("is-open");
        swiper.keyboard.enable();
        if (slideVideo()) {
            slideVideo().play().catch(function () { });
        }
    }

    button.addEventListener("click", open);
    modal.querySelector(".video-modal-close").addEventListener("click", close);
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            close();
        }
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modal.classList.contains("is-open")) {
            close();
        }
    });

    swiper.on("slideChange", sync);
    sync();
}
