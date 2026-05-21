import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_BASE = "/api";

const HomeCategoryCarousel = ({ title, categoryId, categoryPath, size = 500 }) => {
  const trackRef = useRef(null);
  const windowRef = useRef(null);
  const currentTranslateRef = useRef(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      if (!categoryId) return;
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get(`${API_BASE}/products/category/${categoryId}`, {
          params: { page: 0, size },
        });
        const items = response?.data?.data?.content || [];
        if (isMounted) {
          setProducts(items);
        }
      } catch (err) {
        if (isMounted) {
          setError("Unable to load products");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [categoryId, size]);

  useEffect(() => {
    const track = trackRef.current;
    const windowBox = windowRef.current;

    if (!track || !windowBox) return;

    function updateCarousel() {
      track.style.transform = `translateX(${currentTranslateRef.current}px)`;
    }

    function handleResize() {
      currentTranslateRef.current = 0;
      updateCarousel();
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [products]);

  function getCardsPerPage() {
    if (window.innerWidth <= 767) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 4;
  }

  function handleNext() {
    const track = trackRef.current;
    const windowBox = windowRef.current;

    if (!track || !windowBox) return;

    const cards = track.querySelectorAll(".card_product");
    if (cards.length === 0) return;

    const gap = parseInt(window.getComputedStyle(track).gap) || 0;
    const cardWidth = cards[0].offsetWidth;
    const cardsPerPage = getCardsPerPage();
    const moveAmount = (cardWidth + gap) * cardsPerPage;

    const totalWidth = track.scrollWidth;
    const visibleWidth = windowBox.clientWidth;
    const maxTranslate = totalWidth - visibleWidth;

    currentTranslateRef.current -= moveAmount;

    if (Math.abs(currentTranslateRef.current) > maxTranslate) {
      currentTranslateRef.current = -maxTranslate;
    }

    track.style.transform = `translateX(${currentTranslateRef.current}px)`;
  }

  function handlePrev() {
    const track = trackRef.current;

    if (!track) return;

    const cards = track.querySelectorAll(".card_product");
    if (cards.length === 0) return;

    const gap = parseInt(window.getComputedStyle(track).gap) || 0;
    const cardWidth = cards[0].offsetWidth;
    const cardsPerPage = getCardsPerPage();
    const moveAmount = (cardWidth + gap) * cardsPerPage;

    currentTranslateRef.current += moveAmount;

    if (currentTranslateRef.current > 0) {
      currentTranslateRef.current = 0;
    }

    track.style.transform = `translateX(${currentTranslateRef.current}px)`;
  }

  const formatPrice = (price) => new Intl.NumberFormat("vi-VN").format(Math.floor(price || 0));

  return (
    <div className="w-full bg-[rgb(62,62,63)]">
      <section
        className="
                    product_section
                    mx-auto
                    w-full
                    max-w-[1500px]
                    bg-[rgb(62,62,63)]
                    px-4
                    pt-6
                    pb-3

                    max-[1024px]:px-3
                    max-[1024px]:pt-5
                    max-[1024px]:pb-2

                    max-[767px]:px-[10px]
                    max-[767px]:pt-4
                    max-[767px]:pb-2
                "
      >
        <Link
          to={categoryPath || "#"}
          className="
                        section_title
                        mb-16
                        mt-16
                        block
                        text-center
                        font-['SF_Pro_Display',sans-serif]
                        text-[36px]
                        font-medium
                        text-white
                        no-underline

                        max-[1024px]:mb-4
                        max-[1024px]:text-[30px]

                        max-[767px]:mb-3
                        max-[767px]:text-[26px]
                    "
        >
          {title}
        </Link>

        <div
          className="
                        product-carousel
                        flex
                        items-center
                        justify-center
                        gap-5

                        max-[1024px]:gap-3
                        max-[767px]:relative
                        max-[767px]:gap-0
                    "
        >
          <button
            type="button"
            onClick={handlePrev}
            className="
                            carousel-btn
                            prev-btn
                            h-[50px]
                            w-[50px]
                            shrink-0
                            cursor-pointer
                            rounded-full
                            border-0
                            bg-black/25
                            text-[18px]
                            font-semibold
                            text-white
                            transition
                            duration-300
                            hover:bg-black/45

                            max-[1024px]:h-11
                            max-[1024px]:w-11
                            max-[1024px]:text-base

                            max-[767px]:absolute
                            max-[767px]:left-1
                            max-[767px]:top-1/2
                            max-[767px]:z-10
                            max-[767px]:h-[38px]
                            max-[767px]:w-[38px]
                            max-[767px]:-translate-y-1/2
                            max-[767px]:text-sm
                        "
          >
            &#8592;
          </button>

          <div
            ref={windowRef}
            className="
                            carousel-window
                            w-[1180px]
                            overflow-hidden

                            max-[1024px]:w-[580px]

                            max-[767px]:mx-auto
                            max-[767px]:w-[calc(100vw-20px)]
                            max-[767px]:overflow-hidden
                        "
          >
            <div
              ref={trackRef}
              className="
                                carousel-track
                                flex
                                gap-5
                                transition-transform
                                duration-[400ms]
                                ease-in-out

                                max-[767px]:gap-0
                            "
            >
              {products.map((product) => {
                const discount = product.originalPrice && product.originalPrice > product.basePrice
                  ? Math.round(((product.originalPrice - product.basePrice) / product.originalPrice) * 100)
                  : 0;

                return (
                  <div
                    key={product.id}
                    className="container mx-0 my-[12px] w-[280px] shrink-0 max-[767px]:w-[calc(100vw-20px)]"
                  >
                    <Link
                      to={`/product/${product.id}`}
                      className="
                                        card_product
                                        block
                                        w-[280px]
                                        cursor-pointer
                                        rounded-[22px]
                                        bg-[#2f2f2f]
                                        px-5
                                        py-[40px]
                                        font-['Helvetica_Neue',Helvetica,Arial,'SF_Pro_Display',sans-serif]
                                        no-underline
                                        shadow-[0_12px_24px_rgba(0,0,0,0.2)]
                                        transition-all
                                        duration-300
                                        ease-in-out
                                        hover:-translate-y-[6px]
                                        hover:shadow-[0_16px_28px_rgba(0,0,0,0.28),-8px_8px_18px_-10px_rgba(255,255,255,0.45)]

                                        max-[767px]:w-[calc(100vw-20px)]
                                        max-[767px]:max-w-none
                                        max-[767px]:shrink-0
                                        max-[767px]:px-4
                                        max-[767px]:py-8
                                    "
                    >
                      <div className="product_image mb-4 w-full text-center">
                        <div className="mx-auto flex h-[160px] w-full items-center justify-center overflow-hidden rounded-[16px] bg-[#1a1a1a] text-gray-500">
                          {product.imageUrl ? (
                            <img
                              src={product.imageUrl}
                              alt=""
                              className="max-h-full max-w-full object-contain p-3"
                              loading="lazy"
                            />
                          ) : (
                            <i className="fa-solid fa-image"></i>
                          )}
                        </div>
                      </div>

                      <div className="product_infor">
                        <p className="product_name mb-8 text-center font-['Helvetica_Neue',Helvetica,Arial,'SF_Pro_Display',sans-serif] text-sm font-normal text-white max-[767px]:mb-6 max-[767px]:text-[13px]">
                          {product.name}
                        </p>

                        <div className="price flex items-center justify-center gap-2">
                          <p className="new-price m-0 font-['Helvetica_Neue',Helvetica,Arial,'SF_Pro_Display',sans-serif] text-[18px] font-bold leading-none text-white max-[767px]:text-base">
                            {formatPrice(product.basePrice)} VND
                          </p>
                          {product.originalPrice > product.basePrice && (
                            <>
                              <span className="old-price text-sm font-normal text-[#d7d7d7] line-through max-[767px]:text-[13px]">
                                {formatPrice(product.originalPrice)} VND
                              </span>
                              {discount > 0 && (
                                <span className="discount text-base font-normal text-white max-[767px]:text-sm">
                                  -{discount}%
                                </span>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="
                            carousel-btn
                            next-btn
                            h-[50px]
                            w-[50px]
                            shrink-0
                            cursor-pointer
                            rounded-full
                            border-0
                            bg-black/25
                            text-[18px]
                            font-semibold
                            text-white
                            transition
                            duration-300
                            hover:bg-black/45

                            max-[1024px]:h-11
                            max-[1024px]:w-11
                            max-[1024px]:text-base

                            max-[767px]:absolute
                            max-[767px]:right-1
                            max-[767px]:top-1/2
                            max-[767px]:z-10
                            max-[767px]:h-[38px]
                            max-[767px]:w-[38px]
                            max-[767px]:-translate-y-1/2
                            max-[767px]:text-sm
                        "
          >
            &#8594;
          </button>
        </div>

        {!loading && !error && products.length === 0 && (
          <p className="mt-6 text-center text-sm text-white/70">No products yet</p>
        )}

        {error && (
          <p className="mt-6 text-center text-sm text-red-400">{error}</p>
        )}
      </section>
    </div>
  );
};

export default HomeCategoryCarousel;
