import React, { useEffect } from "react";

const IphoneDisplay = () => {
  useEffect(() => {
    const filterBtn = document.getElementById("filterBtn");
    const filterArrow = document.getElementById("filterArrow");
    const seriesList = document.getElementById("seriesList");
    const seriesButtons = document.querySelectorAll(".series-btn");

    const normalSortButtons = document.querySelectorAll(".sort-item");
    const priceSort = document.getElementById("priceSort");
    const priceSortBtn = document.getElementById("priceSortBtn");
    const priceArrow = document.getElementById("priceArrow");
    const priceDropdown = document.getElementById("priceDropdown");
    const priceOptions = document.querySelectorAll(".price-option");

    const productCards = document.querySelectorAll(".product-card");
    const hiddenProducts = document.querySelectorAll(".product-card.hidden");

    const showMoreBtn = document.getElementById("showMoreBtn");
    const showMoreIcon = document.getElementById("showMoreIcon");

    const filterSortPanel = document.getElementById("filterSortPanel");
    const filterSortInner = document.getElementById("filterSortInner");

    let filterOpen = false;
    let priceOpen = false;
    let showMoreOpen = false;
    let lastScrollY = window.scrollY;

    function openFilter() {
      filterOpen = true;

      seriesList.classList.remove(
        "max-[768px]:max-h-0",
        "max-[768px]:p-0",
        "max-[768px]:opacity-0",
        "max-[768px]:-translate-y-[6px]"
      );

      seriesList.classList.add(
        "max-[768px]:max-h-[460px]",
        "max-[768px]:p-[10px]",
        "max-[768px]:opacity-100",
        "max-[768px]:translate-y-0"
      );

      filterArrow.classList.add("rotate-180");
    }

    function closeFilter() {
      filterOpen = false;

      seriesList.classList.remove(
        "max-[768px]:max-h-[460px]",
        "max-[768px]:p-[10px]",
        "max-[768px]:opacity-100",
        "max-[768px]:translate-y-0"
      );

      seriesList.classList.add(
        "max-[768px]:max-h-0",
        "max-[768px]:p-0",
        "max-[768px]:opacity-0",
        "max-[768px]:-translate-y-[6px]"
      );

      filterArrow.classList.remove("rotate-180");
    }

    function openPrice() {
      priceOpen = true;

      priceDropdown.classList.remove(
        "opacity-0",
        "invisible",
        "-translate-y-1",
        "pointer-events-none"
      );

      priceDropdown.classList.add(
        "opacity-100",
        "visible",
        "translate-y-0",
        "pointer-events-auto"
      );

      priceSortBtn.classList.remove("text-white/55");
      priceSortBtn.classList.add("text-white");

      priceArrow.classList.add("rotate-180");
    }

    function closePrice() {
      priceOpen = false;

      priceDropdown.classList.remove(
        "opacity-100",
        "visible",
        "translate-y-0",
        "pointer-events-auto"
      );

      priceDropdown.classList.add(
        "opacity-0",
        "invisible",
        "-translate-y-1",
        "pointer-events-none"
      );

      priceArrow.classList.remove("rotate-180");
    }

    function clearSortActive() {
      normalSortButtons.forEach(function (item) {
        item.classList.remove("text-white");
        item.classList.add("text-white/55");
      });

      priceOptions.forEach(function (item) {
        item.classList.remove("text-white", "bg-white/[0.055]");
        item.classList.add("text-white/60");
      });

      priceSortBtn.classList.remove("text-white");
      priceSortBtn.classList.add("text-white/55");
    }

    function setSeriesActive(button) {
      seriesButtons.forEach(function (item) {
        item.classList.remove("bg-[#0d0d0e]", "hover:bg-[#0d0d0e]");
        item.classList.add("bg-[#2f2f31]", "hover:bg-[#29292b]");
      });

      button.classList.remove("bg-[#2f2f31]", "hover:bg-[#29292b]");
      button.classList.add("bg-[#0d0d0e]", "hover:bg-[#0d0d0e]");
    }

    filterBtn.addEventListener("click", function (event) {
      event.stopPropagation();

      if (filterOpen) {
        closeFilter();
      } else {
        openFilter();
        closePrice();
      }
    });

    seriesButtons.forEach(function (button) {
      button.addEventListener("click", function (event) {
        event.stopPropagation();

        setSeriesActive(button);
        closePrice();

        if (window.innerWidth <= 768) {
          closeFilter();
        }
      });
    });

    normalSortButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        clearSortActive();

        button.classList.remove("text-white/55");
        button.classList.add("text-white");

        closePrice();
        closeFilter();
      });
    });

    priceSortBtn.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (priceOpen) {
        closePrice();
      } else {
        openPrice();
        closeFilter();
      }
    });

    priceDropdown.addEventListener("click", function (event) {
      event.stopPropagation();
    });

    priceOptions.forEach(function (option) {
      option.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();

        clearSortActive();

        option.classList.remove("text-white/60");
        option.classList.add("text-white", "bg-white/[0.055]");

        priceSortBtn.classList.remove("text-white/55");
        priceSortBtn.classList.add("text-white");

        closePrice();
        closeFilter();
      });
    });

    productCards.forEach(function (card) {
      const capacityItems = card.querySelectorAll(".capacity");

      capacityItems.forEach(function (capacity) {
        capacity.addEventListener("click", function (event) {
          event.preventDefault();
          event.stopPropagation();

          capacityItems.forEach(function (item) {
            item.classList.remove(
              "border",
              "border-white/15",
              "bg-[#1b1b1c]",
              "hover:bg-[#1b1b1c]",
              "text-[#efeff1]"
            );

            item.classList.add(
              "bg-[#1f1f20]",
              "hover:bg-[#181819]",
              "text-[#d7d7db]"
            );
          });

          capacity.classList.remove(
            "bg-[#1f1f20]",
            "hover:bg-[#181819]",
            "text-[#d7d7db]"
          );

          capacity.classList.add(
            "border",
            "border-white/15",
            "bg-[#1b1b1c]",
            "hover:bg-[#1b1b1c]",
            "text-[#efeff1]"
          );
        });
      });
    });

    showMoreBtn.addEventListener("click", function () {
      if (!showMoreOpen) {
        hiddenProducts.forEach(function (product) {
          product.classList.remove("hidden");
          product.classList.add("flex");
        });

        showMoreBtn.querySelector("span").textContent = "Show less";
        showMoreIcon.classList.add("rotate-180");
        showMoreOpen = true;
      } else {
        hiddenProducts.forEach(function (product) {
          product.classList.add("hidden");
          product.classList.remove("flex");
        });

        showMoreBtn.querySelector("span").textContent = "Show more products";
        showMoreIcon.classList.remove("rotate-180");
        showMoreOpen = false;
      }

      closePrice();
      closeFilter();
    });

    document.addEventListener("click", function (event) {
      if (!filterBtn.contains(event.target) && !seriesList.contains(event.target)) {
        closeFilter();
      }

      if (!priceSort.contains(event.target)) {
        closePrice();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeFilter();
        closePrice();
      }
    });

    window.addEventListener("scroll", function () {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 120) {
        filterSortPanel.className = "w-full mb-6";
        filterSortInner.className = "w-full";
        lastScrollY = currentScrollY;
        return;
      }

      if (currentScrollY < lastScrollY) {
        filterSortPanel.className =
          "fixed top-0 left-0 z-[1000] w-full mb-0 py-3 max-[768px]:py-[10px] bg-[#3e3e3f]/95 backdrop-blur-[14px] shadow-[0_12px_28px_rgba(0,0,0,0.22),0_1px_0_rgba(255,255,255,0.04)] transition duration-300";

        filterSortInner.className =
          "w-full max-w-[1180px] max-[1024px]:max-w-[920px] mx-auto px-4 max-[768px]:px-3";
      } else {
        filterSortPanel.className = "w-full mb-6";
        filterSortInner.className = "w-full";

        closeFilter();
        closePrice();
      }

      lastScrollY = currentScrollY;
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        closeFilter();
      }
    });
  }, []);

  return (
    <section className="w-full min-h-screen pt-9 pb-[60px] max-[768px]:pt-7 max-[768px]:pb-[42px] bg-[radial-gradient(circle_at_22%_24%,rgba(255,255,255,0.09),transparent_34%),radial-gradient(circle_at_40%_14%,rgba(255,255,255,0.035),transparent_24%),linear-gradient(180deg,#3f3f40_0%,#3d3d3e_45%,#3e3e3f_100%)]">
      <div className="max-w-[1180px] mx-auto px-4 max-[768px]:px-3 mt-15">
        {/* FILTER SORT PANEL */}
        <div id="filterSortPanel" className="w-full mb-6">
          <div id="filterSortInner" className="w-full">
            {/* FILTER ROW */}
            <div className="flex items-start gap-[10px] mb-4 max-[768px]:relative max-[768px]:flex-col max-[768px]:items-stretch">
              <button
                id="filterBtn"
                type="button"
                className="h-10 min-w-[98px] px-4 rounded-xl border border-white/20 bg-[#0d0d0e] hover:bg-[#0d0d0e] text-white text-sm flex items-center justify-center gap-2 shrink-0 transition duration-300 max-[768px]:w-full"
              >
                <i className="fa-solid fa-sliders text-sm"></i>
                <span>Filter</span>
                <i
                  id="filterArrow"
                  className="fa-solid fa-chevron-down hidden max-[768px]:inline text-[11px] transition duration-300"
                ></i>
              </button>

              <div
                id="seriesList"
                className="flex items-center gap-[10px] flex-1 flex-wrap overflow-visible
                max-[768px]:w-full max-[768px]:max-h-0 max-[768px]:overflow-hidden max-[768px]:flex-col max-[768px]:flex-nowrap max-[768px]:gap-2 max-[768px]:p-0 max-[768px]:rounded-[14px] max-[768px]:bg-[#242426] max-[768px]:opacity-0 max-[768px]:-translate-y-[6px] max-[768px]:transition-all max-[768px]:duration-300"
              >
                <button className=" cursor-pointer series-btn h-10 min-w-[140px] px-[18px] rounded-xl bg-[#0d0d0e] hover:bg-[#0d0d0e] text-white text-sm whitespace-nowrap transition duration-300 max-[768px]:w-full max-[768px]:min-w-full" type="button">
                  iPhone 17 Series
                </button>
                <button className="cursor-pointer series-btn h-10 min-w-[140px] px-[18px] rounded-xl bg-[#2f2f31] hover:bg-[#29292b] text-white text-sm whitespace-nowrap transition duration-300 max-[768px]:w-full max-[768px]:min-w-full" type="button">
                  iPhone Air Series
                </button>
                <button className=" cursor-pointer series-btn h-10 min-w-[140px] px-[18px] rounded-xl bg-[#2f2f31] hover:bg-[#29292b] text-white text-sm whitespace-nowrap transition duration-300 max-[768px]:w-full max-[768px]:min-w-full" type="button">
                  iPhone 16 Series
                </button>
                <button className=" cursor-pointer series-btn h-10 min-w-[140px] px-[18px] rounded-xl bg-[#2f2f31] hover:bg-[#29292b] text-white text-sm whitespace-nowrap transition duration-300 max-[768px]:w-full max-[768px]:min-w-full" type="button">
                  iPhone 15 Series
                </button>
                <button className="cursor-pointer series-btn h-10 min-w-[140px] px-[18px] rounded-xl bg-[#2f2f31] hover:bg-[#29292b] text-white text-sm whitespace-nowrap transition duration-300 max-[768px]:w-full max-[768px]:min-w-full" type="button">
                  iPhone 14 Series
                </button>
                <button className=" cursor-pointer series-btn h-10 min-w-[140px] px-[18px] rounded-xl bg-[#2f2f31] hover:bg-[#29292b] text-white text-sm whitespace-nowrap transition duration-300 max-[768px]:w-full max-[768px]:min-w-full" type="button">
                  iPhone 13 Series
                </button>
                <button className="cursor-pointer series-btn h-10 min-w-[140px] px-[18px] rounded-xl bg-[#2f2f31] hover:bg-[#29292b] text-white text-sm whitespace-nowrap transition duration-300 max-[768px]:w-full max-[768px]:min-w-full" type="button">
                  iPhone 12 Series
                </button>
                <button className="cursor-pointer series-btn h-10 min-w-[140px] px-[18px] rounded-xl bg-[#2f2f31] hover:bg-[#29292b] text-white text-sm whitespace-nowrap transition duration-300 max-[768px]:w-full max-[768px]:min-w-full" type="button">
                  iPhone 11 Series
                </button>
                <button className="cursor-pointer series-btn h-10 min-w-[140px] px-[18px] rounded-xl bg-[#2f2f31] hover:bg-[#29292b] text-white text-sm whitespace-nowrap transition duration-300 max-[768px]:w-full max-[768px]:min-w-full" type="button">
                  iPhone SE Series
                </button>
              </div>
            </div>

            {/* SORT ROW */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-white">Sort by:</span>

              <button className="sort-item bg-transparent text-sm text-white transition duration-300" type="button" data-sort="featured">
                Featured
              </button>
              <span className="text-white/65 text-[11px]">•</span>

              <button className="sort-item bg-transparent text-sm text-white/55 hover:text-white transition duration-300" type="button" data-sort="best-seller">
                Best seller
              </button>
              <span className="text-white/65 text-[11px]">•</span>

              <button className="sort-item bg-transparent text-sm text-white/55 hover:text-white transition duration-300" type="button" data-sort="discount">
                Discount
              </button>
              <span className="text-white/65 text-[11px]">•</span>

              <button className="sort-item bg-transparent text-sm text-white/55 hover:text-white transition duration-300" type="button" data-sort="newest">
                Newest
              </button>
              <span className="text-white/65 text-[11px]">•</span>

              <div id="priceSort" className="relative inline-flex items-center">
                <button
                  id="priceSortBtn"
                  className="price-sort-btn bg-transparent text-sm text-white/55 hover:text-white transition duration-300 inline-flex items-center gap-[5px]"
                  type="button"
                >
                  Price
                  <i id="priceArrow" className="fa-solid fa-chevron-down text-[10px] transition duration-300"></i>
                </button>

                <div
                  id="priceDropdown"
                  className="absolute top-[calc(100%+8px)] left-0 z-[1001] w-[145px] py-[6px] rounded-[10px] bg-[#111] shadow-[0_10px_22px_rgba(0,0,0,0.36)] opacity-0 invisible -translate-y-1 pointer-events-none transition-all duration-200"
                >
                  <button className="price-option w-full h-[34px] px-3 bg-transparent text-white/60 text-left text-[12.5px] hover:text-white hover:bg-white/[0.055]" type="button" data-sort="price-asc">
                    Price low to high
                  </button>
                  <button className="price-option w-full h-[34px] px-3 bg-transparent text-white/60 text-left text-[12.5px] hover:text-white hover:bg-white/[0.055]" type="button" data-sort="price-desc">
                    Price high to low
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-3 max-[1024px]:grid-cols-2 max-[768px]:grid-cols-1 gap-[22px]">
          {/* PRODUCT 1 */}
          <a href="#" className="product-card relative min-h-[460px] pt-12 px-[22px] pb-[54px] rounded-3xl overflow-hidden text-center bg-[#2f2f2f] text-inherit no-underline shadow-[0_14px_28px_rgba(0,0,0,0.22)] flex flex-col items-center justify-center transition duration-300 hover:-translate-y-[6px]">
            <div className="w-full h-[225px] mb-6 flex items-center justify-center">
              <img className="block max-w-[82%] max-h-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.24)]" src="./images/iphone13.png" alt="iPhone 13" />
            </div>
            <h3 className="mb-[14px] text-[#eeeeef] text-[15px] font-semibold">iPhone 13 128GB</h3>
            <div className="flex items-baseline justify-center gap-[6px] flex-wrap">
              <span className="text-[#f2f2f4] text-[17px] font-extrabold">11.990.000đ</span>
              <span className="text-[#bdbdc3] text-[12.5px] line-through">13.990.000đ</span>
              <span className="text-[#e4e4e7] text-[13px] font-bold">-14%</span>
            </div>
          </a>

          {/* PRODUCT 2 */}
          <a href="#" className="product-card relative min-h-[460px] pt-12 px-[22px] pb-[54px] rounded-3xl overflow-hidden text-center bg-[#2f2f2f] text-inherit no-underline shadow-[0_14px_28px_rgba(0,0,0,0.22)] flex flex-col items-center justify-center transition duration-300 hover:-translate-y-[6px]">
            <div className="w-full h-[225px] mb-6 flex items-center justify-center">
              <img className="block max-w-[82%] max-h-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.24)]" src="./images/iphone14.png" alt="iPhone 14" />
            </div>
            <h3 className="mb-[14px] text-[#eeeeef] text-[15px] font-semibold">iPhone 14 128GB</h3>
            <div className="flex items-baseline justify-center gap-[6px] flex-wrap">
              <span className="text-[#f2f2f4] text-[17px] font-extrabold">13.990.000đ</span>
              <span className="text-[#bdbdc3] text-[12.5px] line-through">16.990.000đ</span>
              <span className="text-[#e4e4e7] text-[13px] font-bold">-17%</span>
            </div>
          </a>

          {/* PRODUCT 3 */}
          <a href="#" className="product-card relative min-h-[460px] pt-12 px-[22px] pb-[54px] rounded-3xl overflow-hidden text-center bg-[#2f2f2f] text-inherit no-underline shadow-[0_14px_28px_rgba(0,0,0,0.22)] flex flex-col items-center justify-center transition duration-300 hover:-translate-y-[6px]">
            <div className="w-full h-[225px] mb-6 flex items-center justify-center">
              <img className="block max-w-[82%] max-h-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.24)]" src="https://cdn.tgdd.vn/Products/Images/42/240259/s16/iphone-14-blue-1-2-650x650.png" alt="iPhone 16e" />
            </div>

            <div className="flex items-center justify-center gap-2 flex-wrap mb-[18px]">
              <span className="capacity min-w-[62px] h-[34px] px-3 rounded-lg border border-white/15 bg-[#1b1b1c] hover:bg-[#1b1b1c] text-[#efeff1] text-[13px] font-bold inline-flex items-center justify-center transition duration-300">
                128GB
              </span>
              <span className="capacity min-w-[62px] h-[34px] px-3 rounded-lg bg-[#1f1f20] hover:bg-[#181819] text-[#d7d7db] text-[13px] font-bold inline-flex items-center justify-center transition duration-300">
                512GB
              </span>
            </div>

            <h3 className="mb-[14px] text-[#eeeeef] text-[15px] font-semibold">iPhone 16e</h3>
            <div className="flex items-baseline justify-center gap-[6px] flex-wrap">
              <span className="text-[#f2f2f4] text-[17px] font-extrabold">13.990.000đ</span>
              <span className="text-[#bdbdc3] text-[12.5px] line-through">16.990.000đ</span>
              <span className="text-[#e4e4e7] text-[13px] font-bold">-17%</span>
            </div>
          </a>

          {/* PRODUCT 4 */}
          <a href="#" className="product-card relative min-h-[460px] pt-12 px-[22px] pb-[54px] rounded-3xl overflow-hidden text-center bg-[#2f2f2f] text-inherit no-underline shadow-[0_14px_28px_rgba(0,0,0,0.22)] flex flex-col items-center justify-center transition duration-300 hover:-translate-y-[6px]">
            <div className="w-full h-[225px] mb-6 flex items-center justify-center">
              <img className="block max-w-[82%] max-h-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.24)]" src="./images/iphone16.png" alt="iPhone 16" />
            </div>

            <div className="flex items-center justify-center gap-2 flex-wrap mb-[18px]">
              <span className="capacity min-w-[62px] h-[34px] px-3 rounded-lg border border-white/15 bg-[#1b1b1c] hover:bg-[#1b1b1c] text-[#efeff1] text-[13px] font-bold inline-flex items-center justify-center transition duration-300">
                256GB
              </span>
              <span className="capacity min-w-[62px] h-[34px] px-3 rounded-lg bg-[#1f1f20] hover:bg-[#181819] text-[#d7d7db] text-[13px] font-bold inline-flex items-center justify-center transition duration-300">
                512GB
              </span>
            </div>

            <h3 className="mb-[14px] text-[#eeeeef] text-[15px] font-semibold">iPhone 16</h3>
            <div className="flex items-baseline justify-center gap-[6px] flex-wrap">
              <span className="text-[#f2f2f4] text-[17px] font-extrabold">21.990.000đ</span>
              <span className="text-[#bdbdc3] text-[12.5px] line-through">24.990.000đ</span>
              <span className="text-[#e4e4e7] text-[13px] font-bold">-12%</span>
            </div>
          </a>

          {/* PRODUCT 5 */}
          <a href="#" className="product-card relative min-h-[460px] pt-12 px-[22px] pb-[54px] rounded-3xl overflow-hidden text-center bg-[#2f2f2f] text-inherit no-underline shadow-[0_14px_28px_rgba(0,0,0,0.22)] flex flex-col items-center justify-center transition duration-300 hover:-translate-y-[6px]">
            <div className="w-full h-[225px] mb-6 flex items-center justify-center">
              <img className="block max-w-[82%] max-h-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.24)]" src="./images/iphone15.png" alt="iPhone 15" />
            </div>

            <div className="flex items-center justify-center gap-2 flex-wrap mb-[18px]">
              <span className="capacity min-w-[62px] h-[34px] px-3 rounded-lg border border-white/15 bg-[#1b1b1c] hover:bg-[#1b1b1c] text-[#efeff1] text-[13px] font-bold inline-flex items-center justify-center transition duration-300">
                128GB
              </span>
              <span className="capacity min-w-[62px] h-[34px] px-3 rounded-lg bg-[#1f1f20] hover:bg-[#181819] text-[#d7d7db] text-[13px] font-bold inline-flex items-center justify-center transition duration-300">
                256GB
              </span>
              <span className="capacity min-w-[62px] h-[34px] px-3 rounded-lg bg-[#1f1f20] hover:bg-[#181819] text-[#d7d7db] text-[13px] font-bold inline-flex items-center justify-center transition duration-300">
                512GB
              </span>
            </div>

            <h3 className="mb-[14px] text-[#eeeeef] text-[15px] font-semibold">iPhone 15</h3>
            <div className="flex items-baseline justify-center gap-[6px] flex-wrap">
              <span className="text-[#f2f2f4] text-[17px] font-extrabold">18.990.000đ</span>
              <span className="text-[#bdbdc3] text-[12.5px] line-through">22.990.000đ</span>
              <span className="text-[#e4e4e7] text-[13px] font-bold">-17%</span>
            </div>
          </a>

          {/* PRODUCT 6 */}
          <a href="#" className="product-card relative min-h-[460px] pt-12 px-[22px] pb-[54px] rounded-3xl overflow-hidden text-center bg-[#2f2f2f] text-inherit no-underline shadow-[0_14px_28px_rgba(0,0,0,0.22)] flex flex-col items-center justify-center transition duration-300 hover:-translate-y-[6px]">
            <div className="w-full h-[225px] mb-6 flex items-center justify-center">
              <img className="block max-w-[82%] max-h-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.24)]" src="./images/iphone15plus.png" alt="iPhone 15 Plus" />
            </div>

            <div className="flex items-center justify-center gap-2 flex-wrap mb-[18px]">
              <span className="capacity min-w-[62px] h-[34px] px-3 rounded-lg border border-white/15 bg-[#1b1b1c] hover:bg-[#1b1b1c] text-[#efeff1] text-[13px] font-bold inline-flex items-center justify-center transition duration-300">
                128GB
              </span>
              <span className="capacity min-w-[62px] h-[34px] px-3 rounded-lg bg-[#1f1f20] hover:bg-[#181819] text-[#d7d7db] text-[13px] font-bold inline-flex items-center justify-center transition duration-300">
                512GB
              </span>
            </div>

            <h3 className="mb-[14px] text-[#eeeeef] text-[15px] font-semibold">iPhone 15 Plus</h3>
            <div className="flex items-baseline justify-center gap-[6px] flex-wrap">
              <span className="text-[#f2f2f4] text-[17px] font-extrabold">17.990.000đ</span>
              <span className="text-[#bdbdc3] text-[12.5px] line-through">21.990.000đ</span>
              <span className="text-[#e4e4e7] text-[13px] font-bold">-18%</span>
            </div>
          </a>

          {/* HIDDEN PRODUCT 7 */}
          <a href="#" className="product-card hidden relative min-h-[460px] pt-12 px-[22px] pb-[54px] rounded-3xl overflow-hidden text-center bg-[#2f2f2f] text-inherit no-underline shadow-[0_14px_28px_rgba(0,0,0,0.22)] flex-col items-center justify-center transition duration-300 hover:-translate-y-[6px]">
            <div className="w-full h-[225px] mb-6 flex items-center justify-center">
              <img className="block max-w-[82%] max-h-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.24)]" src="./images/iphone17.png" alt="iPhone 17" />
            </div>
            <h3 className="mb-[14px] text-[#eeeeef] text-[15px] font-semibold">iPhone 17</h3>
            <div className="flex items-baseline justify-center gap-[6px] flex-wrap">
              <span className="text-[#f2f2f4] text-[17px] font-extrabold">24.590.000đ</span>
              <span className="text-[#bdbdc3] text-[12.5px] line-through">24.990.000đ</span>
              <span className="text-[#e4e4e7] text-[13px] font-bold">-1%</span>
            </div>
          </a>

          {/* HIDDEN PRODUCT 8 */}
          <a href="#" className="product-card hidden relative min-h-[460px] pt-12 px-[22px] pb-[54px] rounded-3xl overflow-hidden text-center bg-[#2f2f2f] text-inherit no-underline shadow-[0_14px_28px_rgba(0,0,0,0.22)] flex-col items-center justify-center transition duration-300 hover:-translate-y-[6px]">
            <div className="w-full h-[225px] mb-6 flex items-center justify-center">
              <img className="block max-w-[82%] max-h-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.24)]" src="./images/iphone17promax.png" alt="iPhone 17 Pro Max" />
            </div>
            <h3 className="mb-[14px] text-[#eeeeef] text-[15px] font-semibold">iPhone 17 Pro Max</h3>
            <div className="flex items-baseline justify-center gap-[6px] flex-wrap">
              <span className="text-[#f2f2f4] text-[17px] font-extrabold">37.590.000đ</span>
              <span className="text-[#bdbdc3] text-[12.5px] line-through">37.990.000đ</span>
              <span className="text-[#e4e4e7] text-[13px] font-bold">-1%</span>
            </div>
          </a>
        </div>

        {/* SHOW MORE */}
        <div className="w-full mt-[34px] flex items-center justify-center">
          <button id="showMoreBtn" className="min-w-[270px] h-[54px] px-[30px] rounded-2xl bg-[#2f2f2f] hover:bg-[#29292b] text-white text-sm flex items-center justify-center gap-[10px] shadow-[0_12px_26px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-[3px]" type="button">
            <span>Show more products</span>
            <i id="showMoreIcon" className="fa-solid fa-chevron-down text-xs transition duration-300"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default IphoneDisplay;