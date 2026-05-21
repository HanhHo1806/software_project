import React, { useEffect } from "react";

const VIDEO_URL = import.meta.env.VITE_HERO_VIDEO_URL || "";

const VideoHero = () => {
    useEffect(() => {
        const video = document.getElementById("heroVideo");

        const playBtn = document.getElementById("playBtn");
        const muteBtn = document.getElementById("muteBtn");
        const fullscreenBtn = document.getElementById("fullscreenBtn");

        if (!video || !playBtn || !muteBtn || !fullscreenBtn) return;

        function handlePlayPause() {
            if (video.paused) {
                video.play();

                playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            } else {
                video.pause();

                playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            }
        }

        function handleMute() {
            video.muted = !video.muted;

            if (video.muted) {
                muteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
            } else {
                muteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
            }
        }

        function handleFullscreen() {
            if (video.requestFullscreen) {
                video.requestFullscreen();
            } else if (video.webkitRequestFullscreen) {
                video.webkitRequestFullscreen();
            } else if (video.msRequestFullscreen) {
                video.msRequestFullscreen();
            }
        }

        function handleLoad() {
            video.play().catch(function () {
                playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            });
        }

        playBtn.addEventListener("click", handlePlayPause);
        muteBtn.addEventListener("click", handleMute);
        fullscreenBtn.addEventListener("click", handleFullscreen);
        window.addEventListener("load", handleLoad);

        handleLoad();

        return () => {
            playBtn.removeEventListener("click", handlePlayPause);
            muteBtn.removeEventListener("click", handleMute);
            fullscreenBtn.removeEventListener("click", handleFullscreen);
            window.removeEventListener("load", handleLoad);
        };
    }, []);

    return (
        <section className="relative mt-25 h-screen min-h-[620px] w-full overflow-hidden bg-black max-[768px]:min-h-[590px]">
            {/* VIDEO */}
            <video
                id="heroVideo"
                className="block h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                poster="https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg"
            >
                {VIDEO_URL && <source src={VIDEO_URL} type="video/mp4" />}
            </video>

            {/* DARK OVERLAY */}
            <div
                className="
                    absolute
                    inset-0
                    z-[2]
                    bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.18)_45%,rgba(0,0,0,0.55)_75%,rgba(0,0,0,0.92)_100%),linear-gradient(to_bottom,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.1)_45%,rgba(0,0,0,0.78)_86%,rgba(0,0,0,1)_100%)]
                "
            ></div>

            {/* HERO CONTENT */}
            <div
                className="
                    absolute
                    bottom-[58px]
                    left-1/2
                    z-[5]
                    w-full
                    max-w-[900px]
                    -translate-x-1/2
                    px-5
                    text-center
                    text-white

                    max-[1024px]:bottom-14
                    max-[768px]:bottom-[86px]
                "
            >
                <p
                    className="
                        mb-[10px]
                        text-[14px]
                        tracking-[0.1px]
                        text-white/90
                        [text-shadow:0_4px_14px_rgba(0,0,0,0.7)]

                        max-[768px]:mb-[9px]
                        max-[768px]:text-[13px]
                    "
                >
                    Member of <span className="font-bold text-white">MIT Digital</span>
                </p>

                <h1
                    className="
                        inline-flex
                        items-baseline
                        justify-center
                        gap-[6px]
                        font-['Helvetica_Neue',Helvetica,Arial,sans-serif]
                        text-[clamp(42px,6.5vw,88px)]
                        font-extrabold
                        italic
                        leading-[0.95]
                        tracking-[-2px]
                        text-white
                        [text-shadow:0_6px_22px_rgba(0,0,0,0.55),0_0_22px_rgba(255,255,255,0.08)]

                        max-[768px]:gap-1
                        max-[768px]:text-[clamp(38px,12vw,54px)]
                        max-[768px]:tracking-[-1px]

                        max-[480px]:text-[42px]
                    "
                >
                    <span className="text-white italic">MIT</span>

                    <span className="inline-block font-black italic tracking-[-0.5px] text-[#ff2735] max-[768px]:tracking-normal">
                        Z
                    </span>

                    <span className="inline-block font-black italic tracking-[-0.5px] text-[#00b65f] max-[768px]:tracking-normal">
                        O
                    </span>

                    <span className="inline-block font-black italic tracking-[-0.5px] text-[#04aeea] max-[768px]:tracking-normal">
                        N
                    </span>

                    <span className="inline-block font-black italic tracking-[-0.5px] text-[#ec1496] max-[768px]:tracking-normal">
                        E
                    </span>
                </h1>

                <p
                    className="
                        mt-[14px]
                        text-[17px]
                        font-normal
                        tracking-normal
                        text-white/85
                        [text-shadow:0_4px_16px_rgba(0,0,0,0.65)]

                        max-[1024px]:text-base
                        max-[768px]:mt-3
                        max-[768px]:px-[18px]
                        max-[768px]:text-sm
                        max-[480px]:text-[13px]
                    "
                >
                    Explore the newest iPhone experience
                </p>
            </div>

            {/* VIDEO CONTROLS */}
            <div
                className="
                    absolute
                    bottom-[34px]
                    right-[34px]
                    z-[8]
                    flex
                    items-center
                    gap-3

                    max-[768px]:right-1/2
                    max-[768px]:bottom-6
                    max-[768px]:translate-x-1/2
                "
            >
                <button
                    id="playBtn"
                    type="button"
                    className="
                        flex
                        h-[46px]
                        w-[46px]
                        cursor-pointer
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-white/40
                        bg-black/30
                        text-base
                        text-white
                        backdrop-blur
                        transition
                        duration-300
                        hover:-translate-y-0.5
                        hover:bg-white/15

                        max-[768px]:h-[42px]
                        max-[768px]:w-[42px]
                    "
                >
                    <i className="fa-solid fa-pause"></i>
                </button>

                <button
                    id="muteBtn"
                    type="button"
                    className="
                        flex
                        h-[46px]
                        w-[46px]
                        cursor-pointer
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-white/40
                        bg-black/30
                        text-base
                        text-white
                        backdrop-blur
                        transition
                        duration-300
                        hover:-translate-y-0.5
                        hover:bg-white/15

                        max-[768px]:h-[42px]
                        max-[768px]:w-[42px]
                    "
                >
                    <i className="fa-solid fa-volume-xmark"></i>
                </button>

                <button
                    id="fullscreenBtn"
                    type="button"
                    className="
                        flex
                        h-[46px]
                        w-[46px]
                        cursor-pointer
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-white/40
                        bg-black/30
                        text-base
                        text-white
                        backdrop-blur
                        transition
                        duration-300
                        hover:-translate-y-0.5
                        hover:bg-white/15

                        max-[768px]:h-[42px]
                        max-[768px]:w-[42px]
                    "
                >
                    <i className="fa-solid fa-expand"></i>
                </button>
            </div>
        </section>
    );
};

export default VideoHero;