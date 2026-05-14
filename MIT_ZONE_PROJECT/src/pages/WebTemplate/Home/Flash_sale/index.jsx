import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_BASE = "/api";

const ProductCard = ({ sale }) => {
    const product = sale?.product;
    const basePrice = Number(product?.basePrice ?? 0);
    const originalPrice = Number(product?.originalPrice ?? basePrice);
    const discountFromSale = sale?.discountPercent ? Math.round(Number(sale.discountPercent)) : 0;
    const discountFromPrice = originalPrice > basePrice
        ? Math.round(((originalPrice - basePrice) / originalPrice) * 100)
        : 0;
    const discountPercent = discountFromSale || discountFromPrice;
    const stockLeft = sale?.stockLimit ?? null;

    const formatPrice = (price) => new Intl.NumberFormat("vi-VN").format(Math.floor(price || 0));

    return (
        <Link
            to={product?.id ? `/product/${product.id}` : "#"}
            className="sale-card block w-[145px] shrink-0 rounded-[14px] bg-[#2f2f2f] px-[10px] pb-6 pt-8 no-underline sm:w-[155px] sm:pb-7 sm:pt-9 lg:w-[160px]"
        >
            <div className="mb-3 w-full text-center">
                <div className="mx-auto flex h-[86px] w-[86px] items-center justify-center overflow-hidden rounded-[10px] bg-[#1a1a1a] text-gray-500">
                    {product?.imageUrl ? (
                        <img
                            src={product.imageUrl}
                            alt=""
                            className="h-full w-full object-contain p-1"
                            loading="lazy"
                        />
                    ) : (
                        <i className="fa-solid fa-image"></i>
                    )}
                </div>
            </div>

            <div className="text-center">
                <h3 className="mb-2 min-h-[34px] text-xs font-normal leading-[1.4] text-white">
                    {product?.name || "Product"}
                </h3>

                <p className="mb-[6px] text-base font-bold text-[#ff9f1a]">
                    {formatPrice(basePrice)}₫
                </p>

                <div className="mb-[10px] flex items-center justify-center gap-1">
                    {originalPrice > basePrice && (
                        <span className="text-[10px] text-[#9b9b9b] line-through">
                            {formatPrice(originalPrice)}₫
                        </span>
                    )}

                    {discountPercent > 0 && (
                        <span className="rounded bg-[#ff140a] px-[6px] py-1 text-[9px] font-bold leading-none text-white">
                            -{discountPercent}%
                        </span>
                    )}
                </div>

                <div className="relative">
                    <span className="absolute left-0 top-1/2 z-[2] -translate-y-1/2 text-lg">
                        🔥
                    </span>

                    <div className="flex h-5 w-full items-center justify-center rounded-full bg-[#f5b400] pl-[14px]">
                        <span className="text-[10px] font-medium text-[#111]">
                            {stockLeft !== null ? `Only ${stockLeft} left` : "Limited stock"}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

const FlashSale = () => {
    const trackRef = useRef(null);
    const windowRef = useRef(null);
    const currentTranslateRef = useRef(0);
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        const fetchSales = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await axios.get(`${API_BASE}/flash-sales`, {
                    params: { page: 0, size: 12 },
                });
                const items = response?.data?.data?.content || [];
                if (isMounted) {
                    setSales(items);
                }
            } catch (err) {
                if (isMounted) {
                    setError("Unable to load flash sales");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchSales();

        return () => {
            isMounted = false;
        };
    }, []);

    useEffect(() => {
        const hoursBox = document.getElementById("hours");
        const minutesBox = document.getElementById("minutes");
        const secondsBox = document.getElementById("seconds");

        if (!hoursBox || !minutesBox || !secondsBox) return;

        const ONE_DAY = 24 * 60 * 60 * 1000;

        let saleEndTime = localStorage.getItem("flashSaleEndTime");

        if (!saleEndTime || Number(saleEndTime) <= Date.now()) {
            saleEndTime = Date.now() + ONE_DAY;
            localStorage.setItem("flashSaleEndTime", saleEndTime);
        }

        function updateCountdown() {
            const now = Date.now();
            let distance = Number(saleEndTime) - now;

            if (distance <= 0) {
                saleEndTime = Date.now() + ONE_DAY;
                localStorage.setItem("flashSaleEndTime", saleEndTime);
                distance = Number(saleEndTime) - Date.now();
            }

            const hours = Math.floor(distance / (1000 * 60 * 60));
            const minutes = Math.floor(
                (distance % (1000 * 60 * 60)) / (1000 * 60)
            );
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            hoursBox.textContent = String(hours).padStart(2, "0");
            minutesBox.textContent = String(minutes).padStart(2, "0");
            secondsBox.textContent = String(seconds).padStart(2, "0");
        }

        updateCountdown();

        const countdownInterval = setInterval(updateCountdown, 1000);

        return () => {
            clearInterval(countdownInterval);
        };
    }, []);

    useEffect(() => {
        const track = trackRef.current;
        const windowBox = windowRef.current;

        if (!track || !windowBox) return;

        function getCards() {
            return track.querySelectorAll(".sale-card");
        }

        function getMoveAmount() {
            const cards = getCards();

            if (cards.length === 0) return 0;

            const cardWidth = cards[0].offsetWidth;
            const gap = parseInt(window.getComputedStyle(track).gap) || 0;

            return cardWidth + gap;
        }

        function getMaxTranslate() {
            const maxTranslate = track.scrollWidth - windowBox.clientWidth;
            return maxTranslate > 0 ? maxTranslate : 0;
        }

        function updateCarousel() {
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
                currentTranslateRef.current = 0;
            }

            updateCarousel();
        }

        function handlePrev() {
            const moveAmount = getMoveAmount();
            const maxTranslate = getMaxTranslate();

            if (maxTranslate <= 0) {
                currentTranslateRef.current = 0;
                updateCarousel();
                return;
            }

            currentTranslateRef.current += moveAmount;

            if (currentTranslateRef.current > 0) {
                currentTranslateRef.current = -maxTranslate;
            }

            updateCarousel();
        }

        function handleResize() {
            currentTranslateRef.current = 0;
            updateCarousel();
        }

        window.addEventListener("resize", handleResize);

        const autoCarousel = setInterval(() => {
            handleNext();
        }, 3000);

        window.flashSaleNext = handleNext;
        window.flashSalePrev = handlePrev;

        return () => {
            clearInterval(autoCarousel);
            window.removeEventListener("resize", handleResize);
            delete window.flashSaleNext;
            delete window.flashSalePrev;
        };
    }, []);

    return (
        <div className="w-full overflow-x-hidden bg-[rgb(62,62,63)] px-4 pb-10 pt-[40px] font-['Helvetica_Neue',Helvetica,Arial,sans-serif] sm:px-5 md:pt-[48px] lg:pt-[56px]">
            <section className="mx-auto w-full max-w-[1109px] overflow-hidden rounded-[22px] bg-[#111] xl:overflow-visible">
                {/* HEADER */}
                <div className="flex w-full flex-col items-center justify-between gap-6 rounded-t-[22px] bg-[#111] px-[18px] py-[26px] md:flex-row md:px-[22px] md:py-[30px]">
                    <div className="w-full flex-1 text-center md:text-left">
                        <img
                            src="https://cdnv2.tgdd.vn/webmwg/2024/tz/images/icon-fs.png"
                            alt="Flash Sale"
                            className="mx-auto block w-[230px] max-w-full sm:w-[260px] md:mx-0 lg:w-[320px]"
                        />
                    </div>

                    <div className="w-full min-w-0 text-center md:w-auto md:min-w-[200px]">
                        <p className="mb-2 text-sm font-bold text-white sm:text-base">
                            TIMES
                        </p>

                        <div className="flex items-center justify-center gap-[6px]">
                            <span
                                id="hours"
                                className="flex h-10 min-w-10 items-center justify-center rounded-[10px] bg-black text-xl font-bold text-white sm:h-11 sm:min-w-11 sm:text-2xl"
                            >
                                00
                            </span>

                            <span className="text-xl font-bold text-white sm:text-2xl">
                                :
                            </span>

                            <span
                                id="minutes"
                                className="flex h-10 min-w-10 items-center justify-center rounded-[10px] bg-black text-xl font-bold text-white sm:h-11 sm:min-w-11 sm:text-2xl"
                            >
                                00
                            </span>

                            <span className="text-xl font-bold text-white sm:text-2xl">
                                :
                            </span>

                            <span
                                id="seconds"
                                className="flex h-10 min-w-10 items-center justify-center rounded-[10px] bg-black text-xl font-bold text-white sm:h-11 sm:min-w-11 sm:text-2xl"
                            >
                                00
                            </span>
                        </div>
                    </div>

                    <div className="flex w-full flex-1 items-center justify-center gap-5 sm:gap-7 md:justify-end">
                        <a
                            href="#"
                            className="relative flex min-w-[115px] flex-col gap-1 text-center text-white no-underline after:absolute after:bottom-[-10px] after:left-1/2 after:h-1 after:w-[45px] after:-translate-x-1/2 after:rounded-full after:bg-white after:content-[''] sm:min-w-[130px] sm:after:w-[50px]"
                        >
                            <span className="text-sm font-medium sm:text-base">
                                Now Live
                            </span>
                            <strong className="text-base font-bold sm:text-lg">
                                08:00 - 23:59
                            </strong>
                        </a>

                        <a
                            href="#"
                            className="relative flex min-w-[115px] flex-col gap-1 text-center text-white no-underline sm:min-w-[130px]"
                        >
                            <span className="text-sm font-medium sm:text-base">
                                Tomorrow
                            </span>
                            <strong className="text-base font-bold sm:text-lg">
                                09:00 - 23:59
                            </strong>
                        </a>
                    </div>
                </div>

                {/* PRODUCT SECTION */}
                <div className="m-0 w-full rounded-b-[22px] bg-[#111] p-4 sm:p-5">
                    <div className="relative flex items-center justify-center">
                        <button
                            type="button"
                            onClick={() => window.flashSalePrev && window.flashSalePrev()}
                            className="prev-btn hidden absolute left-4 top-1/2 z-20 h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-none bg-black/50 text-lg font-semibold text-white transition duration-300 hover:bg-black/70 md:flex lg:left-5 xl:left-[-70px] xl:h-[54px] xl:w-[54px] xl:text-xl"
                        >
                            &#8592;
                        </button>

                        <div
                            ref={windowRef}
                            className="carousel_window w-full overflow-hidden px-0 md:px-[68px] lg:px-[74px] xl:px-0"
                        >
                            <div
                                ref={trackRef}
                                className="carousel_track flex gap-4 transition-transform duration-[400ms] ease-in-out sm:gap-5"
                            >
                                    {sales.map((sale) => (
                                        <ProductCard key={sale.id} sale={sale} />
                                    ))}
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => window.flashSaleNext && window.flashSaleNext()}
                            className="next-btn hidden absolute right-4 top-1/2 z-20 h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-none bg-black/50 text-lg font-semibold text-white transition duration-300 hover:bg-black/70 md:flex lg:right-5 xl:right-[-70px] xl:h-[54px] xl:w-[54px] xl:text-xl"
                        >
                            &#8594;
                        </button>
                    </div>

                    {!loading && !error && sales.length === 0 && (
                        <p className="mt-4 text-center text-sm text-white/70">No flash sales available</p>
                    )}

                    {error && (
                        <p className="mt-4 text-center text-sm text-red-400">{error}</p>
                    )}
                </div>
            </section>
        </div>
    );
};

export default FlashSale;