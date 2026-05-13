import React, { useEffect, useRef } from "react";

const HomeNew = () => {
    const trackRef = useRef(null);
    const windowRef = useRef(null);
    const currentTranslateRef = useRef(0);

    useEffect(() => {
        currentTranslateRef.current = 0;
        updateCarousel();

        function handleResize() {
            currentTranslateRef.current = 0;
            updateCarousel();
        }

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    function getCards() {
        const track = trackRef.current;
        if (!track) return [];
        return track.querySelectorAll(".news-card");
    }

    function getGap() {
        const track = trackRef.current;
        if (!track) return 0;

        const style = window.getComputedStyle(track);
        return parseInt(style.gap) || 0;
    }

    function getCardsPerPage() {
        if (window.innerWidth <= 768) {
            return 1;
        }

        if (window.innerWidth <= 1200) {
            return 2;
        }

        return 3;
    }

    function getMoveAmount() {
        const cards = getCards();

        if (cards.length === 0) {
            return 0;
        }

        const cardWidth = cards[0].offsetWidth;
        const gap = getGap();
        const cardsPerPage = getCardsPerPage();

        return (cardWidth + gap) * cardsPerPage;
    }

    function getMaxTranslate() {
        const track = trackRef.current;
        const windowBox = windowRef.current;

        if (!track || !windowBox) return 0;

        const totalWidth = track.scrollWidth;
        const visibleWidth = windowBox.clientWidth;

        const maxTranslate = totalWidth - visibleWidth;

        return maxTranslate > 0 ? maxTranslate : 0;
    }

    function updateCarousel() {
        const track = trackRef.current;

        if (!track) return;

        track.style.transform = `translateX(${currentTranslateRef.current}px)`;
    }

    function handleNext() {
        const moveAmount = getMoveAmount();
        const maxTranslate = getMaxTranslate();

        if (maxTranslate <= 0) {
            currentTranslateRef.current = 0;
            updateCarousel();
            return;
        }

        currentTranslateRef.current -= moveAmount;

        if (Math.abs(currentTranslateRef.current) > maxTranslate) {
            currentTranslateRef.current = -maxTranslate;
        }

        updateCarousel();
    }

    function handlePrev() {
        const moveAmount = getMoveAmount();

        currentTranslateRef.current += moveAmount;

        if (currentTranslateRef.current > 0) {
            currentTranslateRef.current = 0;
        }

        updateCarousel();
    }

    return (
        <section
            className="
                w-full
                overflow-hidden
                bg-[rgb(62,62,63)]
                py-[55px]

                max-[1200px]:py-[50px]
                max-[768px]:px-[14px]
                max-[768px]:py-[40px]
                max-[480px]:px-3
                max-[480px]:py-9
            "
        >
            <h2
                className="
                    mb-[48px]
                    text-center
                    text-[34px]
                    font-medium
                    text-white

                    max-[1200px]:mb-[42px]
                    max-[1200px]:text-[32px]
                    max-[768px]:mb-[30px]
                    max-[768px]:text-[28px]
                    max-[480px]:mb-[26px]
                    max-[480px]:text-[26px]
                "
            >
                News
            </h2>

            <div
                className="
                    relative
                    mx-auto
                    flex
                    w-full
                    max-w-[1300px]
                    items-center
                    justify-center
                "
            >
                <button
                    type="button"
                    onClick={handlePrev}
                    className="
                        mr-[28px]
                        z-10
                        flex
                        h-[56px]
                        w-[56px]
                        cursor-pointer
                        items-center
                        justify-center
                        rounded-full
                        border-0
                        bg-[rgba(20,20,20,0.35)]
                        text-[28px]
                        text-[#bfbfbf]
                        transition
                        duration-300
                        hover:bg-[rgba(20,20,20,0.6)]
                        hover:text-white

                        max-[1200px]:mr-[18px]
                        max-[1200px]:h-[50px]
                        max-[1200px]:w-[50px]
                        max-[1200px]:text-[24px]

                        max-[768px]:absolute
                        max-[768px]:left-2
                        max-[768px]:top-1/2
                        max-[768px]:mr-0
                        max-[768px]:h-[42px]
                        max-[768px]:w-[42px]
                        max-[768px]:-translate-y-1/2
                        max-[768px]:bg-[rgba(20,20,20,0.55)]
                        max-[768px]:text-[22px]

                        max-[480px]:h-10
                        max-[480px]:w-10
                        max-[480px]:text-[21px]
                    "
                >
                    &#8592;
                </button>

                <div
                    ref={windowRef}
                    className="
                        carousel-window
                        w-[1080px]
                        overflow-hidden

                        max-[1200px]:w-[728px]
                        max-[768px]:w-full
                    "
                >
                    <div
                        ref={trackRef}
                        className="
                            flex
                            translate-x-0
                            gap-[28px]
                            transition-transform
                            duration-[400ms]
                            ease-in-out

                            max-[1200px]:gap-6
                            max-[768px]:gap-[14px]
                            max-[480px]:gap-3
                        "
                    >
                        {/* CARD 1 */}
                        <a
                            href="#"
                            className="
                                news-card
                                block
                                h-[370px]
                                w-[340px]
                                shrink-0
                                overflow-hidden
                                rounded-[18px]
                                bg-[#2f2f2f]
                                no-underline
                                transition
                                duration-300
                                hover:-translate-y-[5px]
                                hover:shadow-[0_14px_26px_rgba(0,0,0,0.25)]

                                max-[1200px]:h-[365px]
                                max-[1200px]:w-[352px]

                                max-[768px]:h-[350px]
                                max-[768px]:w-[calc(100vw-28px)]

                                max-[480px]:h-[330px]
                                max-[480px]:w-[calc(100vw-24px)]
                            "
                        >
                            <div
                                className="
                                    h-[195px]
                                    w-full
                                    overflow-hidden

                                    max-[1200px]:h-[195px]
                                    max-[768px]:h-[190px]
                                    max-[480px]:h-[175px]
                                "
                            >
                                <img
                                    src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1593136/code-cach-nhap-code-roll-an-anime-thumb639134910517865423.jpg"
                                    alt="Code Roll an Anime"
                                    className="block h-full w-full object-cover"
                                />
                            </div>

                            <div
                                className="
                                    flex
                                    h-[175px]
                                    flex-col
                                    justify-between
                                    bg-[#2f2f2f]
                                    px-[18px]
                                    pb-5
                                    pt-[18px]

                                    max-[1200px]:h-[170px]
                                    max-[768px]:h-[160px]
                                    max-[768px]:px-4
                                    max-[768px]:pb-[18px]
                                    max-[768px]:pt-4

                                    max-[480px]:h-[155px]
                                    max-[480px]:px-[15px]
                                    max-[480px]:pb-[17px]
                                    max-[480px]:pt-[15px]
                                "
                            >
                                <h3
                                    className="
                                        text-[17px]
                                        font-semibold
                                        leading-[1.35]
                                        text-white

                                        max-[768px]:text-base
                                        max-[480px]:text-[15px]
                                    "
                                >
                                    Code Roll an Anime 05/2026 mới nhất, cách nhập code đầy đủ
                                </h3>

                                <p className="text-sm font-normal text-[#8e8e8e] max-[768px]:text-[13px]">
                                    2 ngày trước
                                </p>
                            </div>
                        </a>

                        {/* CARD 2 */}
                        <a
                            href="#"
                            className="news-card block h-[370px] w-[340px] shrink-0 overflow-hidden rounded-[18px] bg-[#2f2f2f] no-underline transition duration-300 hover:-translate-y-[5px] hover:shadow-[0_14px_26px_rgba(0,0,0,0.25)] max-[1200px]:h-[365px] max-[1200px]:w-[352px] max-[768px]:h-[350px] max-[768px]:w-[calc(100vw-28px)] max-[480px]:h-[330px] max-[480px]:w-[calc(100vw-24px)]"
                        >
                            <div className="h-[195px] w-full overflow-hidden max-[1200px]:h-[195px] max-[768px]:h-[190px] max-[480px]:h-[175px]">
                                <img
                                    src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1593147/code-survive-the-apocalypse-moi-nhat-thumb639134887800139821.jpg"
                                    alt="Code Survive the Apocalypse"
                                    className="block h-full w-full object-cover"
                                />
                            </div>

                            <div className="flex h-[175px] flex-col justify-between bg-[#2f2f2f] px-[18px] pb-5 pt-[18px] max-[1200px]:h-[170px] max-[768px]:h-[160px] max-[768px]:px-4 max-[768px]:pb-[18px] max-[768px]:pt-4 max-[480px]:h-[155px] max-[480px]:px-[15px] max-[480px]:pb-[17px] max-[480px]:pt-[15px]">
                                <h3 className="text-[17px] font-semibold leading-[1.35] text-white max-[768px]:text-base max-[480px]:text-[15px]">
                                    Code Survive the Apocalypse 05/2026 mới nhất, cách nhập code
                                </h3>

                                <p className="text-sm font-normal text-[#8e8e8e] max-[768px]:text-[13px]">
                                    2 ngày trước
                                </p>
                            </div>
                        </a>

                        {/* CARD 3 */}
                        <a
                            href="#"
                            className="news-card block h-[370px] w-[340px] shrink-0 overflow-hidden rounded-[18px] bg-[#2f2f2f] no-underline transition duration-300 hover:-translate-y-[5px] hover:shadow-[0_14px_26px_rgba(0,0,0,0.25)] max-[1200px]:h-[365px] max-[1200px]:w-[352px] max-[768px]:h-[350px] max-[768px]:w-[calc(100vw-28px)] max-[480px]:h-[330px] max-[480px]:w-[calc(100vw-24px)]"
                        >
                            <div className="h-[195px] w-full overflow-hidden max-[1200px]:h-[195px] max-[768px]:h-[190px] max-[480px]:h-[175px]">
                                <img
                                    src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1593168/code-slime-seas-anime-rpg-thumb639135055445771207.jpg"
                                    alt="Code Slime Seas Anime RPG"
                                    className="block h-full w-full object-cover"
                                />
                            </div>

                            <div className="flex h-[175px] flex-col justify-between bg-[#2f2f2f] px-[18px] pb-5 pt-[18px] max-[1200px]:h-[170px] max-[768px]:h-[160px] max-[768px]:px-4 max-[768px]:pb-[18px] max-[768px]:pt-4 max-[480px]:h-[155px] max-[480px]:px-[15px] max-[480px]:pb-[17px] max-[480px]:pt-[15px]">
                                <h3 className="text-[17px] font-semibold leading-[1.35] text-white max-[768px]:text-base max-[480px]:text-[15px]">
                                    Code Slime Seas Anime RPG 05/2026 mới nhất, cách nhập code
                                </h3>

                                <p className="text-sm font-normal text-[#8e8e8e] max-[768px]:text-[13px]">
                                    2 ngày trước
                                </p>
                            </div>
                        </a>

                        {/* CARD 4 */}
                        <a
                            href="#"
                            className="news-card block h-[370px] w-[340px] shrink-0 overflow-hidden rounded-[18px] bg-[#2f2f2f] no-underline transition duration-300 hover:-translate-y-[5px] hover:shadow-[0_14px_26px_rgba(0,0,0,0.25)] max-[1200px]:h-[365px] max-[1200px]:w-[352px] max-[768px]:h-[350px] max-[768px]:w-[calc(100vw-28px)] max-[480px]:h-[330px] max-[480px]:w-[calc(100vw-24px)]"
                        >
                            <div className="h-[195px] w-full overflow-hidden max-[1200px]:h-[195px] max-[768px]:h-[190px] max-[480px]:h-[175px]">
                                <img
                                    src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1593136/code-cach-nhap-code-roll-an-anime-thumb639134910517865423.jpg"
                                    alt="Code Roll an Anime"
                                    className="block h-full w-full object-cover"
                                />
                            </div>

                            <div className="flex h-[175px] flex-col justify-between bg-[#2f2f2f] px-[18px] pb-5 pt-[18px] max-[1200px]:h-[170px] max-[768px]:h-[160px] max-[768px]:px-4 max-[768px]:pb-[18px] max-[768px]:pt-4 max-[480px]:h-[155px] max-[480px]:px-[15px] max-[480px]:pb-[17px] max-[480px]:pt-[15px]">
                                <h3 className="text-[17px] font-semibold leading-[1.35] text-white max-[768px]:text-base max-[480px]:text-[15px]">
                                    Code Roll an Anime 05/2026 mới nhất, cách nhập code đầy đủ
                                </h3>

                                <p className="text-sm font-normal text-[#8e8e8e] max-[768px]:text-[13px]">
                                    2 ngày trước
                                </p>
                            </div>
                        </a>

                        {/* CARD 5 */}
                        <a
                            href="#"
                            className="news-card block h-[370px] w-[340px] shrink-0 overflow-hidden rounded-[18px] bg-[#2f2f2f] no-underline transition duration-300 hover:-translate-y-[5px] hover:shadow-[0_14px_26px_rgba(0,0,0,0.25)] max-[1200px]:h-[365px] max-[1200px]:w-[352px] max-[768px]:h-[350px] max-[768px]:w-[calc(100vw-28px)] max-[480px]:h-[330px] max-[480px]:w-[calc(100vw-24px)]"
                        >
                            <div className="h-[195px] w-full overflow-hidden max-[1200px]:h-[195px] max-[768px]:h-[190px] max-[480px]:h-[175px]">
                                <img
                                    src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1593147/code-survive-the-apocalypse-moi-nhat-thumb639134887800139821.jpg"
                                    alt="Code Survive the Apocalypse"
                                    className="block h-full w-full object-cover"
                                />
                            </div>

                            <div className="flex h-[175px] flex-col justify-between bg-[#2f2f2f] px-[18px] pb-5 pt-[18px] max-[1200px]:h-[170px] max-[768px]:h-[160px] max-[768px]:px-4 max-[768px]:pb-[18px] max-[768px]:pt-4 max-[480px]:h-[155px] max-[480px]:px-[15px] max-[480px]:pb-[17px] max-[480px]:pt-[15px]">
                                <h3 className="text-[17px] font-semibold leading-[1.35] text-white max-[768px]:text-base max-[480px]:text-[15px]">
                                    Code Survive the Apocalypse 05/2026 mới nhất, cách nhập code
                                </h3>

                                <p className="text-sm font-normal text-[#8e8e8e] max-[768px]:text-[13px]">
                                    2 ngày trước
                                </p>
                            </div>
                        </a>

                        {/* CARD 6 */}
                        <a
                            href="#"
                            className="news-card block h-[370px] w-[340px] shrink-0 overflow-hidden rounded-[18px] bg-[#2f2f2f] no-underline transition duration-300 hover:-translate-y-[5px] hover:shadow-[0_14px_26px_rgba(0,0,0,0.25)] max-[1200px]:h-[365px] max-[1200px]:w-[352px] max-[768px]:h-[350px] max-[768px]:w-[calc(100vw-28px)] max-[480px]:h-[330px] max-[480px]:w-[calc(100vw-24px)]"
                        >
                            <div className="h-[195px] w-full overflow-hidden max-[1200px]:h-[195px] max-[768px]:h-[190px] max-[480px]:h-[175px]">
                                <img
                                    src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1593168/code-slime-seas-anime-rpg-thumb639135055445771207.jpg"
                                    alt="Code Slime Seas Anime RPG"
                                    className="block h-full w-full object-cover"
                                />
                            </div>

                            <div className="flex h-[175px] flex-col justify-between bg-[#2f2f2f] px-[18px] pb-5 pt-[18px] max-[1200px]:h-[170px] max-[768px]:h-[160px] max-[768px]:px-4 max-[768px]:pb-[18px] max-[768px]:pt-4 max-[480px]:h-[155px] max-[480px]:px-[15px] max-[480px]:pb-[17px] max-[480px]:pt-[15px]">
                                <h3 className="text-[17px] font-semibold leading-[1.35] text-white max-[768px]:text-base max-[480px]:text-[15px]">
                                    Code Slime Seas Anime RPG 05/2026 mới nhất, cách nhập code
                                </h3>

                                <p className="text-sm font-normal text-[#8e8e8e] max-[768px]:text-[13px]">
                                    2 ngày trước
                                </p>
                            </div>
                        </a>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={handleNext}
                    className="
                        ml-[28px]
                        z-10
                        flex
                        h-[56px]
                        w-[56px]
                        cursor-pointer
                        items-center
                        justify-center
                        rounded-full
                        border-0
                        bg-[rgba(20,20,20,0.35)]
                        text-[28px]
                        text-[#bfbfbf]
                        transition
                        duration-300
                        hover:bg-[rgba(20,20,20,0.6)]
                        hover:text-white

                        max-[1200px]:ml-[18px]
                        max-[1200px]:h-[50px]
                        max-[1200px]:w-[50px]
                        max-[1200px]:text-[24px]

                        max-[768px]:absolute
                        max-[768px]:right-2
                        max-[768px]:top-1/2
                        max-[768px]:ml-0
                        max-[768px]:h-[42px]
                        max-[768px]:w-[42px]
                        max-[768px]:-translate-y-1/2
                        max-[768px]:bg-[rgba(20,20,20,0.55)]
                        max-[768px]:text-[22px]

                        max-[480px]:h-10
                        max-[480px]:w-10
                        max-[480px]:text-[21px]
                    "
                >
                    &#8594;
                </button>
            </div>
        </section>
    );
};

export default HomeNew;