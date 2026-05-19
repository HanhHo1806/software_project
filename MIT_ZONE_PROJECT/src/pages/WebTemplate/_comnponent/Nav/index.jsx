import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../../../store/authSlice";
import client from "../../../../api/client";
import { guestCartLineCount } from "../../../../lib/guestCart";

const Nav = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, user } = useSelector((s) => s.auth);

  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  // Sync cart count: guest from localStorage, logged-in from server
  useEffect(() => {
    if (token) {
      client
        .get("/cart")
        .then((res) => {
          const items = res.data?.data?.items || [];
          setCartCount(items.reduce((s, i) => s + Number(i.quantity || 0), 0));
        })
        .catch(() => {});
    } else {
      setCartCount(guestCartLineCount());
    }
  }, [token]);

  // Keep guest count in sync when items are added
  useEffect(() => {
    if (token) return;
    const onGuestCart = () => setCartCount(guestCartLineCount());
    window.addEventListener("mitzone:guestCart", onGuestCart);
    return () => window.removeEventListener("mitzone:guestCart", onGuestCart);
  }, [token]);

  useEffect(() => {
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const openSearch = document.getElementById("openSearch");
    const closeSearch = document.getElementById("closeSearch");
    const searchOverlay = document.getElementById("searchOverlay");
    const menuItems = document.querySelectorAll(".menu-item");

    if (!menuBtn || !mobileMenu || !openSearch || !closeSearch || !searchOverlay) {
      return;
    }

    function showMenu() {
      mobileMenu.classList.remove("opacity-0", "invisible", "-translate-y-3");
      mobileMenu.classList.add("opacity-100", "visible", "translate-y-0");
      menuItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 70}ms`;
        item.classList.remove("opacity-0", "translate-y-2");
        item.classList.add("opacity-100", "translate-y-0");
      });
    }

    function hideMenu() {
      mobileMenu.classList.remove("opacity-100", "visible", "translate-y-0");
      mobileMenu.classList.add("opacity-0", "invisible", "-translate-y-3");
      menuItems.forEach((item) => {
        item.style.transitionDelay = "0ms";
        item.classList.remove("opacity-100", "translate-y-0");
        item.classList.add("opacity-0", "translate-y-2");
      });
    }

    function handleMenuClick() {
      const isMenuHidden =
        mobileMenu.classList.contains("invisible") ||
        mobileMenu.classList.contains("opacity-0");
      if (isMenuHidden) showMenu();
      else hideMenu();
    }

    function handleOpenSearch() {
      searchOverlay.classList.remove("opacity-0", "invisible");
      searchOverlay.classList.add("opacity-100", "visible");
      if (window.innerWidth < 1280) hideMenu();
      document.getElementById("searchInput")?.focus();
    }

    function handleCloseSearch() {
      searchOverlay.classList.add("opacity-0", "invisible");
      searchOverlay.classList.remove("opacity-100", "visible");
    }

    function handleResize() {
      if (window.innerWidth >= 1280) {
        mobileMenu.classList.remove(
          "opacity-0", "invisible", "-translate-y-3",
          "opacity-100", "visible", "translate-y-0"
        );
        menuItems.forEach((item) => {
          item.style.transitionDelay = "0ms";
          item.classList.remove("opacity-0", "translate-y-2");
          item.classList.add("opacity-100", "translate-y-0");
        });
      } else {
        hideMenu();
      }
    }

    menuBtn.addEventListener("click", handleMenuClick);
    openSearch.addEventListener("click", handleOpenSearch);
    closeSearch.addEventListener("click", handleCloseSearch);
    window.addEventListener("resize", handleResize);

    if (window.innerWidth >= 1280) {
      menuItems.forEach((item) => {
        item.classList.remove("opacity-0", "translate-y-2");
        item.classList.add("opacity-100", "translate-y-0");
      });
    }

    return () => {
      menuBtn.removeEventListener("click", handleMenuClick);
      openSearch.removeEventListener("click", handleOpenSearch);
      closeSearch.removeEventListener("click", handleCloseSearch);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    // Close overlay
    const overlay = document.getElementById("searchOverlay");
    if (overlay) {
      overlay.classList.add("opacity-0", "invisible");
      overlay.classList.remove("opacity-100", "visible");
    }
    navigate(`/search?query=${encodeURIComponent(q)}`);
    setSearchQuery("");
  }

  const navLinkClass =
    "flex h-auto w-full items-start px-5 py-[14px] text-[14px] font-normal text-white no-underline transition-colors duration-300 hover:bg-[#2f2f2f] xl:h-[65px] xl:w-auto xl:min-w-[100px] xl:items-center xl:justify-center xl:px-4 xl:py-0";

  const navItemClass =
    "menu-item w-full translate-y-2 opacity-0 transition-all duration-500 xl:w-auto xl:translate-y-0 xl:opacity-100";

  return (
    <>
      <nav className="fixed left-0 top-0 z-[1000] w-full border-b border-gray-700 bg-[#101010]">
        <div className="mx-auto flex min-h-[65px] w-full max-w-[1200px] items-center justify-between gap-6 px-3 sm:px-4">
          {/* LEFT */}
          <div className="flex min-w-0 items-center">
            <Link
              to="/"
              className="shrink-0 whitespace-nowrap text-[18px] font-normal italic leading-none text-white no-underline sm:text-[22px] xl:text-[26px]"
            >
              MIT
              <span className="text-[rgb(234,29,40)]">Z</span>
              <span className="text-[rgb(8,162,73)]">O</span>
              <span className="text-[rgb(2,175,239)]">N</span>
              <span className="text-[rgb(193,25,141)]">E</span>
            </Link>

            <div className="ml-3 mr-[30px] hidden h-[25px] w-px bg-[rgb(222,222,222)] xl:block"></div>

            <div className="hidden text-[rgb(222,222,222)] xl:block">
              <i className="fa-brands fa-apple pb-[5px] text-[26px]"></i>
              <p className="text-[11px] font-light leading-tight">
                Premium <br />
                Reseller
              </p>
            </div>
          </div>

          {/* CENTER MENU */}
          <div
            id="mobileMenu"
            className="invisible absolute left-0 top-[65px] w-full -translate-y-3 border-t border-[#2f2f2f] bg-[#101010] py-[15px] opacity-0 transition-all duration-300 ease-out xl:visible xl:static xl:flex xl:flex-1 xl:translate-y-0 xl:justify-center xl:border-0 xl:bg-transparent xl:p-0 xl:opacity-100"
          >
            <ul className="flex flex-col items-start xl:flex-row xl:items-center xl:justify-center xl:gap-2">
              <li className={navItemClass}>
                <Link to="/iphone" className={navLinkClass}>iPhone</Link>
              </li>
              <li className={navItemClass}>
                <Link to="/mac" className={navLinkClass}>Mac</Link>
              </li>
              <li className={navItemClass}>
                <Link to="/ipad" className={navLinkClass}>iPad</Link>
              </li>
              <li className={navItemClass}>
                <Link to="/watch" className={navLinkClass}>Watch</Link>
              </li>
              <li className={navItemClass}>
                <Link to="/headphones" className={navLinkClass}>Headphones</Link>
              </li>
              <li className={navItemClass}>
                <Link to="/accessories" className={navLinkClass}>Accessories</Link>
              </li>
              <li className={navItemClass}>
                <Link to="/news" className={navLinkClass}>News</Link>
              </li>
            </ul>
          </div>

          {/* RIGHT */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {token ? (
              <div className="hidden max-w-[180px] items-center gap-2 sm:flex">
                <Link
                  to="/orders"
                  className="text-xs text-white/60 no-underline hover:text-white/90"
                >
                  Orders
                </Link>
                <span className="text-white/20">|</span>
                <span className="truncate text-xs text-white/70" title={user?.email}>
                  {user?.fullName || user?.email}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    dispatch(logout());
                    navigate("/");
                  }}
                  className="rounded-full border border-white/15 bg-transparent px-2.5 py-1 text-[11px] text-white/80 hover:bg-white/10"
                >
                  Log out
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="rounded-full border border-yellow-400/60 px-3 py-1.5 text-xs font-medium text-yellow-400 no-underline hover:bg-yellow-400/10"
              >
                Sign in
              </Link>
            )}

            <button
              id="openSearch"
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border-none bg-[#2f2f2f] text-white transition duration-300 hover:bg-[#4a4a4a]"
            >
              <i className="fa-solid fa-magnifying-glass text-[16px] sm:text-[18px]"></i>
            </button>

            {/* Cart with badge */}
            <Link
              to="/cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#2f2f2f] text-white no-underline transition duration-300 hover:bg-[#4a4a4a]"
            >
              <i className="fa-solid fa-bag-shopping text-[18px] sm:text-[20px]"></i>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 text-[10px] font-bold text-black">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            <button
              id="menuBtn"
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-yellow-400 bg-[#2f2f2f] text-white xl:hidden"
            >
              <i className="fa-solid fa-bars text-[18px]"></i>
            </button>
          </div>
        </div>
      </nav>

      {/* SEARCH OVERLAY */}
      <div
        id="searchOverlay"
        className="invisible fixed inset-0 z-[2000] flex items-start justify-center bg-black/90 pt-[66px] opacity-0 transition-all duration-300"
      >
        <form
          onSubmit={handleSearchSubmit}
          className="flex h-[60px] w-[90%] max-w-[700px] items-center rounded-lg bg-black px-5"
        >
          <i className="fa-solid fa-magnifying-glass text-[16px] text-white"></i>

          <input
            id="searchInput"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for products"
            className="mx-[15px] h-full flex-1 border-none bg-transparent text-[14px] text-white outline-none placeholder:text-[#aaa]"
          />

          <button
            id="closeSearch"
            type="button"
            className="cursor-pointer border-none bg-transparent text-[24px] text-white"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </form>
      </div>
    </>
  );
};

export default Nav;
