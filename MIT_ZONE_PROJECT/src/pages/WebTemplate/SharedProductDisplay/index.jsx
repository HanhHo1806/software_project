import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchProducts, fetchProductsByCategory } from "../../../store/productsSlice";

const DynamicProductDisplay = ({ categoryId = 2, componentName = "MacDisplay" }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.products);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [displayCount, setDisplayCount] = useState(8);

  useEffect(() => {
    if (categoryId) {
      dispatch(fetchProductsByCategory({ categoryId, page: 0, size: 500 }));
    } else {
      dispatch(fetchProducts({ page: 0, size: 500 }));
    }
  }, [dispatch, categoryId]);

  useEffect(() => {
    const filtered = categoryId ? products.filter(p => p.categoryId === categoryId) : products;
    setFilteredProducts(filtered);
    setDisplayCount(8);
  }, [products, categoryId]);

  useEffect(() => {
    const filterBtn = document.getElementById("filterBtn");
    const filterArrow = document.getElementById("filterArrow");
    const seriesList = document.getElementById("seriesList");
    const seriesButtons = document.querySelectorAll(".series-btn");

    const normalSortButtons = document.querySelectorAll(".sort-item");
    const priceSortBtn = document.getElementById("priceSortBtn");
    const priceArrow = document.getElementById("priceArrow");
    const priceDropdown = document.getElementById("priceDropdown");
    const priceOptions = document.querySelectorAll(".price-option");

    let filterOpen = false;
    let priceOpen = false;

    function openFilter() {
      filterOpen = true;
      seriesList.classList.remove("max-[768px]:max-h-0", "max-[768px]:p-0", "max-[768px]:opacity-0", "max-[768px]:-translate-y-[6px]");
      seriesList.classList.add("max-[768px]:max-h-[460px]", "max-[768px]:p-[10px]", "max-[768px]:opacity-100", "max-[768px]:translate-y-0");
      filterArrow.classList.add("rotate-180");
    }

    function closeFilter() {
      filterOpen = false;
      seriesList.classList.remove("max-[768px]:max-h-[460px]", "max-[768px]:p-[10px]", "max-[768px]:opacity-100", "max-[768px]:translate-y-0");
      seriesList.classList.add("max-[768px]:max-h-0", "max-[768px]:p-0", "max-[768px]:opacity-0", "max-[768px]:-translate-y-[6px]");
      filterArrow.classList.remove("rotate-180");
    }

    function openPrice() {
      priceOpen = true;
      priceDropdown.classList.remove("opacity-0", "invisible", "-translate-y-1", "pointer-events-none");
      priceDropdown.classList.add("opacity-100", "visible", "translate-y-0", "pointer-events-auto");
      priceSortBtn.classList.remove("text-white/55");
      priceSortBtn.classList.add("text-white");
      priceArrow.classList.add("rotate-180");
    }

    function closePrice() {
      priceOpen = false;
      priceDropdown.classList.remove("opacity-100", "visible", "translate-y-0", "pointer-events-auto");
      priceDropdown.classList.add("opacity-0", "invisible", "-translate-y-1", "pointer-events-none");
      priceArrow.classList.remove("rotate-180");
    }

    if (!filterBtn) return;

    filterBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      filterOpen ? closeFilter() : (openFilter(), closePrice());
    });

    seriesButtons.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        seriesButtons.forEach(b => b.classList.remove("bg-[#0d0d0e]", "hover:bg-[#0d0d0e]"));
        btn.classList.add("bg-[#0d0d0e]", "hover:bg-[#0d0d0e]");
        closePrice();
        if (window.innerWidth <= 768) closeFilter();
      });
    });

    normalSortButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        normalSortButtons.forEach(b => b.classList.remove("text-white"));
        btn.classList.add("text-white");
        closePrice();
        closeFilter();
      });
    });

    priceSortBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      priceOpen ? closePrice() : (openPrice(), closeFilter());
    });

    priceDropdown?.addEventListener("click", (e) => e.stopPropagation());

    priceOptions.forEach(opt => {
      opt.addEventListener("click", (e) => {
        e.stopPropagation();
        normalSortButtons.forEach(b => b.classList.remove("text-white"));
        opt.classList.add("text-white", "bg-white/[0.055]");
        closePrice();
      });
    });
  }, [filteredProducts]);

  const formatPrice = (price) => new Intl.NumberFormat("vi-VN").format(Math.floor(price));
  const getDiscount = (basePrice, originalPrice) => !originalPrice || originalPrice <= basePrice ? 0 : Math.round(((originalPrice - basePrice) / originalPrice) * 100);

  const handleProductClick = (e, productId) => {
    e.preventDefault();
    navigate(`/product/${productId}`);
  };

  const visibleProducts = filteredProducts.slice(0, displayCount);
  const hasMore = displayCount < filteredProducts.length;

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 max-w-[1200px] mx-auto">
      <div className="mb-8 sm:mb-12">
        <div id="filterSortPanel" className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          <div id="filterSortInner" className="flex flex-col sm:flex-row gap-4 sm:gap-6 flex-wrap">
            <div className="relative">
              <button id="filterBtn" className="filter-btn flex items-center gap-2 px-4 py-2 bg-[#2f2f2f] hover:bg-[#3f3f3f] text-white rounded-lg transition">
                <i className="fa-solid fa-filter text-sm"></i>
                <span>Filter</span>
                <i id="filterArrow" className="fa-solid fa-chevron-down text-xs transition"></i>
              </button>
              <div id="seriesList" className="absolute top-[calc(100%+8px)] left-0 z-[1001] bg-[#1a1a1a] rounded-lg shadow-lg p-4 max-[768px]:max-h-0 max-[768px]:p-0 max-[768px]:opacity-0 max-[768px]:-translate-y-[6px] transition-all">
                <div className="flex flex-col gap-2 min-w-[200px]">
                  <button className="series-btn px-3 py-2 bg-[#2f2f31] hover:bg-[#29292b] text-white rounded text-left text-sm transition">All</button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-white text-sm flex-wrap">
              <span className="text-white/60">Sort by:</span>
              <button className="sort-item bg-transparent text-white/55 hover:text-white transition">Featured</button>
              <span className="text-white/65">•</span>
              <button className="sort-item bg-transparent text-white/55 hover:text-white transition">Best seller</button>
              <span className="text-white/65">•</span>
              <button className="sort-item bg-transparent text-white/55 hover:text-white transition">Discount</button>
              <span className="text-white/65">•</span>
              <button className="sort-item bg-transparent text-white/55 hover:text-white transition">Newest</button>
              <span className="text-white/65">•</span>

              <div id="priceSort" className="relative inline-flex items-center">
                <button id="priceSortBtn" className="price-sort-btn bg-transparent text-white/55 hover:text-white transition inline-flex items-center gap-[5px]">
                  Price
                  <i id="priceArrow" className="fa-solid fa-chevron-down text-xs transition"></i>
                </button>
                <div id="priceDropdown" className="absolute top-[calc(100%+8px)] left-0 z-[1001] w-[145px] py-[6px] rounded-[10px] bg-[#111] shadow-lg opacity-0 invisible -translate-y-1 pointer-events-none transition-all">
                  <button className="price-option w-full h-[34px] px-3 bg-transparent text-white/60 text-left text-xs hover:text-white hover:bg-white/[0.055] transition">Price low to high</button>
                  <button className="price-option w-full h-[34px] px-3 bg-transparent text-white/60 text-left text-xs hover:text-white hover:bg-white/[0.055] transition">Price high to low</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {visibleProducts.map((product) => {
          const discount = getDiscount(product.basePrice, product.originalPrice);
          return (
            <a
              key={product.id}
              href={`/product/${product.id}`}
              onClick={(e) => handleProductClick(e, product.id)}
              className="product-card relative min-h-[400px] sm:min-h-[460px] pt-8 sm:pt-12 px-4 sm:px-6 pb-12 rounded-2xl sm:rounded-3xl overflow-hidden text-center bg-[#2f2f2f] text-inherit no-underline shadow-[0_14px_28px_rgba(0,0,0,0.22)] flex flex-col items-center justify-center transition hover:-translate-y-[6px]"
            >
              <div className="w-full h-40 sm:h-56 mb-4 sm:mb-6 flex items-center justify-center overflow-hidden rounded-xl bg-[#1a1a1a]">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt=""
                    className="max-h-full max-w-full object-contain p-2"
                    loading="lazy"
                  />
                ) : (
                  <i className="fa-solid fa-image text-3xl sm:text-4xl text-gray-600"></i>
                )}
              </div>
              <h3 className="mb-3 sm:mb-4 text-white text-sm sm:text-base font-semibold line-clamp-2">{product.name}</h3>
              <div className="flex items-baseline justify-center gap-2 sm:gap-3 flex-wrap">
                <span className="text-white text-base sm:text-lg font-extrabold">{formatPrice(product.basePrice)}đ</span>
                {discount > 0 && (
                  <>
                    <span className="text-gray-400 text-xs sm:text-sm line-through">{formatPrice(product.originalPrice)}đ</span>
                    <span className="text-gray-300 text-xs sm:text-sm font-bold">-{discount}%</span>
                  </>
                )}
              </div>
            </a>
          );
        })}
      </div>

      {hasMore && (
        <div className="flex justify-center mt-8 sm:mt-12">
          <button
            id="showMoreBtn"
            onClick={() => setDisplayCount(displayCount + 8)}
            className="px-6 sm:px-8 py-2 sm:py-3 bg-transparent border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-semibold rounded transition"
          >
            <i id="showMoreIcon" className="fa-solid fa-chevron-down mr-2"></i>
            Show More
          </button>
        </div>
      )}
    </div>
  );
};

export default DynamicProductDisplay;
