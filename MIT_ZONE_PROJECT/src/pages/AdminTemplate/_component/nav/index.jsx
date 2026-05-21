import React from 'react'
import { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../../../../store/authSlice';

const NavAdmin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleLogout() {
    dispatch(logout());
    navigate('/login', { replace: true });
  }

  useEffect(() => {
    const navLinks = document.querySelectorAll(".nav-link");

    const sidebar = document.getElementById("sidebar");

    const menuBtn = document.getElementById("menuBtn");
    const menuIcon = document.getElementById("menuIcon");
    const sidebarNav = document.getElementById("sidebarNav");

    const collapseBtn = document.getElementById("collapseBtn");
    const collapseIcon = document.getElementById("collapseIcon");

    const sidebarTop = document.getElementById("sidebarTop");
    const desktopLogo = document.getElementById("desktopLogo");

    /* Click menu: mobile thì đóng dropdown */
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth <= 650) {
          sidebarNav.classList.add("max-[650px]:hidden");
          sidebarNav.classList.remove("max-[650px]:flex");

          menuIcon.classList.remove("fa-xmark");
          menuIcon.classList.add("fa-bars");
        }
      });
    });

    /* Mobile dropdown */
    menuBtn.addEventListener("click", function () {
      sidebarNav.classList.toggle("max-[650px]:hidden");
      sidebarNav.classList.toggle("max-[650px]:flex");

      if (sidebarNav.classList.contains("max-[650px]:flex")) {
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");
      } else {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
      }
    });

    /* Tablet collapse sidebar */
    collapseBtn.addEventListener("click", function () {
      sidebar.classList.toggle("collapsed");

      const navTitles = document.querySelectorAll(".nav-title");
      const navSpans = document.querySelectorAll(".nav-link span");
      const navIcons = document.querySelectorAll(".nav-link i");

      if (sidebar.classList.contains("collapsed")) {
        sidebar.classList.remove(
          "min-[651px]:max-[1024px]:w-[250px]",
          "min-[651px]:max-[1024px]:px-[14px]"
        );

        sidebar.classList.add(
          "min-[651px]:max-[1024px]:w-[86px]",
          "min-[651px]:max-[1024px]:px-3"
        );

        sidebarTop.classList.remove("justify-between");
        sidebarTop.classList.add("justify-center");

        desktopLogo.classList.add("min-[651px]:max-[1024px]:hidden");

        collapseBtn.classList.add(
          "min-[651px]:max-[1024px]:w-[42px]",
          "min-[651px]:max-[1024px]:h-[42px]"
        );

        navTitles.forEach(function (title) {
          title.classList.add("min-[651px]:max-[1024px]:hidden");
        });

        navLinks.forEach(function (link) {
          link.classList.add(
            "min-[651px]:max-[1024px]:justify-center",
            "min-[651px]:max-[1024px]:px-0",
            "min-[651px]:max-[1024px]:py-[13px]"
          );
        });

        navSpans.forEach(function (span) {
          span.classList.add("min-[651px]:max-[1024px]:hidden");
        });

        navIcons.forEach(function (icon) {
          icon.classList.add(
            "min-[651px]:max-[1024px]:w-auto",
            "min-[651px]:max-[1024px]:text-[17px]"
          );
        });

        collapseIcon.classList.remove("fa-angle-left");
        collapseIcon.classList.add("fa-angle-right");
      } else {
        sidebar.classList.remove(
          "min-[651px]:max-[1024px]:w-[86px]",
          "min-[651px]:max-[1024px]:px-3"
        );

        sidebar.classList.add(
          "min-[651px]:max-[1024px]:w-[250px]",
          "min-[651px]:max-[1024px]:px-[14px]"
        );

        sidebarTop.classList.remove("justify-center");
        sidebarTop.classList.add("justify-between");

        desktopLogo.classList.remove("min-[651px]:max-[1024px]:hidden");

        collapseBtn.classList.remove(
          "min-[651px]:max-[1024px]:w-[42px]",
          "min-[651px]:max-[1024px]:h-[42px]"
        );

        navTitles.forEach(function (title) {
          title.classList.remove("min-[651px]:max-[1024px]:hidden");
        });

        navLinks.forEach(function (link) {
          link.classList.remove(
            "min-[651px]:max-[1024px]:justify-center",
            "min-[651px]:max-[1024px]:px-0",
            "min-[651px]:max-[1024px]:py-[13px]"
          );
        });

        navSpans.forEach(function (span) {
          span.classList.remove("min-[651px]:max-[1024px]:hidden");
        });

        navIcons.forEach(function (icon) {
          icon.classList.remove(
            "min-[651px]:max-[1024px]:w-auto",
            "min-[651px]:max-[1024px]:text-[17px]"
          );
        });

        collapseIcon.classList.remove("fa-angle-right");
        collapseIcon.classList.add("fa-angle-left");
      }
    });
  }, []);

  return (
    <div>
      <div className="admin-layout flex w-full h-screen overflow-hidden
        max-[650px]:flex-col
        max-[650px]:min-h-screen
        max-[650px]:h-auto
        max-[650px]:overflow-visible">

        {/* SIDEBAR */}
        <aside id="sidebar" className="sidebar w-[280px] h-screen bg-white text-[#111827]
          px-[18px] py-6 border-r border-[#e5e7eb]
          shrink-0 transition-all duration-300 ease-in-out

          min-[651px]:max-[1024px]:w-[250px]
          min-[651px]:max-[1024px]:px-[14px]
          min-[651px]:max-[1024px]:py-[22px]

          max-[650px]:w-full
          max-[650px]:h-auto
          max-[650px]:p-4
          max-[650px]:border-r-0
          max-[650px]:border-b
          max-[650px]:border-[#e5e7eb]">

          {/* MOBILE HEADER */}
          <div className="mobile-header hidden
            max-[650px]:flex
            max-[650px]:items-center
            max-[650px]:justify-between">

            <div className="logo mobile-logo pl-0">
              <a href="#" className="no-underline text-[#111827] text-2xl font-extrabold italic tracking-[1px] whitespace-nowrap">
                MIT
                <span className="text-[rgb(234,29,40)]">Z</span>
                <span className="text-[rgb(8,162,232)]">O</span>
                <span className="text-[rgb(255,193,7)]">N</span>
                <span className="text-[rgb(34,197,94)]">E</span>
              </a>
            </div>

            <button id="menuBtn" className="menu-btn hidden
              max-[650px]:flex
              max-[650px]:items-center
              max-[650px]:justify-center
              max-[650px]:w-[42px]
              max-[650px]:h-[42px]
              max-[650px]:border-0
              max-[650px]:rounded-xl
              max-[650px]:bg-[#111827]
              max-[650px]:text-white
              max-[650px]:text-xl
              max-[650px]:cursor-pointer
              max-[650px]:hover:bg-[#1f2937]">
              <i className="fa-solid fa-bars" id="menuIcon" />
            </button>
          </div>

          {/* DESKTOP / TABLET TOP */}
          <div id="sidebarTop" className="sidebar-top flex items-center justify-between mb-9
            max-[650px]:hidden">

            <div id="desktopLogo" className="logo desktop-logo pl-[10px]">
              <a href="#" className="no-underline text-[#111827] text-[28px] font-extrabold italic tracking-[1px] whitespace-nowrap
                min-[651px]:max-[1024px]:text-2xl">
                MIT
                <span className="text-[rgb(234,29,40)]">Z</span>
                <span className="text-[rgb(8,162,232)]">O</span>
                <span className="text-[rgb(255,193,7)]">N</span>
                <span className="text-[rgb(34,197,94)]">E</span>
              </a>
            </div>

            <button id="collapseBtn" className="collapse-btn hidden
              min-[651px]:max-[1024px]:flex
              min-[651px]:max-[1024px]:items-center
              min-[651px]:max-[1024px]:justify-center

              w-[34px] h-[34px]
              border-0 rounded-[10px]
              bg-[#f3f4f6]
              text-[#111827]
              cursor-pointer
              text-[15px]
              hover:bg-[#e5e7eb]">
              <i className="fa-solid fa-angle-left" id="collapseIcon" />
            </button>
          </div>

          {/* NAV */}
          <nav id="sidebarNav" className="sidebar-nav flex flex-col gap-[6px]

            max-[650px]:hidden
            max-[650px]:mt-[18px]
            max-[650px]:pt-[14px]
            max-[650px]:border-t
            max-[650px]:border-[#e5e7eb]">

            <p className="nav-title mt-5 mb-2 pl-3 text-xs font-bold text-[#9ca3af]
              uppercase tracking-[0.6px]

              max-[650px]:mt-4
              max-[650px]:mb-2
              max-[650px]:pl-1">
              Main
            </p>

            <NavLink
              to="dashboard"
              className={({ isActive }) =>
                `nav-link flex items-center gap-3 no-underline px-[14px] py-[13px] rounded-[14px] text-[15px] font-medium transition-all duration-[250ms] ease-in-out min-[651px]:max-[1024px]:text-sm min-[651px]:max-[1024px]:px-3 min-[651px]:max-[1024px]:py-3 max-[650px]:w-full max-[650px]:px-[14px] max-[650px]:py-[13px] ${
                  isActive
                    ? "bg-[#111827] text-white shadow-[0_8px_20px_rgba(17,24,39,0.18)]"
                    : "text-[#374151] hover:bg-[#f3f4f6] hover:text-[#111827]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <i className={`fa-solid fa-chart-line w-5 text-base text-center ${isActive ? "text-white" : "text-[#6b7280]"}`} />
                  <span>Dashboard</span>
                </>
              )}
            </NavLink>

            <p className="nav-title mt-5 mb-2 pl-3 text-xs font-bold text-[#9ca3af]
              uppercase tracking-[0.6px]

              max-[650px]:mt-4
              max-[650px]:mb-2
              max-[650px]:pl-1">
              Management
            </p>

            <NavLink
              to="products"
              className={({ isActive }) =>
                `nav-link flex items-center gap-3 no-underline px-[14px] py-[13px] rounded-[14px] text-[15px] font-medium transition-all duration-[250ms] ease-in-out min-[651px]:max-[1024px]:text-sm min-[651px]:max-[1024px]:px-3 min-[651px]:max-[1024px]:py-3 max-[650px]:w-full max-[650px]:px-[14px] max-[650px]:py-[13px] ${
                  isActive
                    ? "bg-[#111827] text-white shadow-[0_8px_20px_rgba(17,24,39,0.18)]"
                    : "text-[#374151] hover:bg-[#f3f4f6] hover:text-[#111827]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <i className={`fa-solid fa-box w-5 text-base text-center ${isActive ? "text-white" : "text-[#6b7280]"}`} />
                  <span>Products</span>
                </>
              )}
            </NavLink>

            <NavLink
              to="category"
              className={({ isActive }) =>
                `nav-link flex items-center gap-3 no-underline px-[14px] py-[13px] rounded-[14px] text-[15px] font-medium transition-all duration-[250ms] ease-in-out min-[651px]:max-[1024px]:text-sm min-[651px]:max-[1024px]:px-3 min-[651px]:max-[1024px]:py-3 max-[650px]:w-full max-[650px]:px-[14px] max-[650px]:py-[13px] ${
                  isActive
                    ? "bg-[#111827] text-white shadow-[0_8px_20px_rgba(17,24,39,0.18)]"
                    : "text-[#374151] hover:bg-[#f3f4f6] hover:text-[#111827]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <i className={`fa-solid fa-layer-group w-5 text-base text-center ${isActive ? "text-white" : "text-[#6b7280]"}`} />
                  <span>Categories</span>
                </>
              )}
            </NavLink>

            <NavLink
              to="orders"
              className={({ isActive }) =>
                `nav-link flex items-center gap-3 no-underline px-[14px] py-[13px] rounded-[14px] text-[15px] font-medium transition-all duration-[250ms] ease-in-out min-[651px]:max-[1024px]:text-sm min-[651px]:max-[1024px]:px-3 min-[651px]:max-[1024px]:py-3 max-[650px]:w-full max-[650px]:px-[14px] max-[650px]:py-[13px] ${
                  isActive
                    ? "bg-[#111827] text-white shadow-[0_8px_20px_rgba(17,24,39,0.18)]"
                    : "text-[#374151] hover:bg-[#f3f4f6] hover:text-[#111827]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <i className={`fa-solid fa-receipt w-5 text-base text-center ${isActive ? "text-white" : "text-[#6b7280]"}`} />
                  <span>Orders</span>
                </>
              )}
            </NavLink>

            <NavLink
              to="customers"
              className={({ isActive }) =>
                `nav-link flex items-center gap-3 no-underline px-[14px] py-[13px] rounded-[14px] text-[15px] font-medium transition-all duration-[250ms] ease-in-out min-[651px]:max-[1024px]:text-sm min-[651px]:max-[1024px]:px-3 min-[651px]:max-[1024px]:py-3 max-[650px]:w-full max-[650px]:px-[14px] max-[650px]:py-[13px] ${
                  isActive
                    ? "bg-[#111827] text-white shadow-[0_8px_20px_rgba(17,24,39,0.18)]"
                    : "text-[#374151] hover:bg-[#f3f4f6] hover:text-[#111827]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <i className={`fa-solid fa-users w-5 text-base text-center ${isActive ? "text-white" : "text-[#6b7280]"}`} />
                  <span>Customers</span>
                </>
              )}
            </NavLink>

            <NavLink
              to="flash-sales"
              className={({ isActive }) =>
                `nav-link flex items-center gap-3 no-underline px-[14px] py-[13px] rounded-[14px] text-[15px] font-medium transition-all duration-[250ms] ease-in-out min-[651px]:max-[1024px]:text-sm min-[651px]:max-[1024px]:px-3 min-[651px]:max-[1024px]:py-3 max-[650px]:w-full max-[650px]:px-[14px] max-[650px]:py-[13px] ${
                  isActive
                    ? "bg-[#111827] text-white shadow-[0_8px_20px_rgba(17,24,39,0.18)]"
                    : "text-[#374151] hover:bg-[#f3f4f6] hover:text-[#111827]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <i className={`fa-solid fa-bolt w-5 text-base text-center ${isActive ? "text-white" : "text-[#6b7280]"}`} />
                  <span>Flash Sales</span>
                </>
              )}
            </NavLink>

            <NavLink
              to="news"
              className={({ isActive }) =>
                `nav-link flex items-center gap-3 no-underline px-[14px] py-[13px] rounded-[14px] text-[15px] font-medium transition-all duration-[250ms] ease-in-out min-[651px]:max-[1024px]:text-sm min-[651px]:max-[1024px]:px-3 min-[651px]:max-[1024px]:py-3 max-[650px]:w-full max-[650px]:px-[14px] max-[650px]:py-[13px] ${
                  isActive
                    ? "bg-[#111827] text-white shadow-[0_8px_20px_rgba(17,24,39,0.18)]"
                    : "text-[#374151] hover:bg-[#f3f4f6] hover:text-[#111827]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <i className={`fa-solid fa-newspaper w-5 text-base text-center ${isActive ? "text-white" : "text-[#6b7280]"}`} />
                  <span>News</span>
                </>
              )}
            </NavLink>

            <p className="nav-title mt-5 mb-2 pl-3 text-xs font-bold text-[#9ca3af]
              uppercase tracking-[0.6px]

              max-[650px]:mt-4
              max-[650px]:mb-2
              max-[650px]:pl-1">
              Account
            </p>

            <NavLink
              to="staff"
              className={({ isActive }) =>
                `nav-link flex items-center gap-3 no-underline px-[14px] py-[13px] rounded-[14px] text-[15px] font-medium transition-all duration-[250ms] ease-in-out min-[651px]:max-[1024px]:text-sm min-[651px]:max-[1024px]:px-3 min-[651px]:max-[1024px]:py-3 max-[650px]:w-full max-[650px]:px-[14px] max-[650px]:py-[13px] ${
                  isActive
                    ? "bg-[#111827] text-white shadow-[0_8px_20px_rgba(17,24,39,0.18)]"
                    : "text-[#374151] hover:bg-[#f3f4f6] hover:text-[#111827]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <i className={`fa-solid fa-user-tie w-5 text-base text-center ${isActive ? "text-white" : "text-[#6b7280]"}`} />
                  <span>Staff</span>
                </>
              )}
            </NavLink>

            <NavLink
              to="roles"
              className={({ isActive }) =>
                `nav-link flex items-center gap-3 no-underline px-[14px] py-[13px] rounded-[14px] text-[15px] font-medium transition-all duration-[250ms] ease-in-out min-[651px]:max-[1024px]:text-sm min-[651px]:max-[1024px]:px-3 min-[651px]:max-[1024px]:py-3 max-[650px]:w-full max-[650px]:px-[14px] max-[650px]:py-[13px] ${
                  isActive
                    ? "bg-[#111827] text-white shadow-[0_8px_20px_rgba(17,24,39,0.18)]"
                    : "text-[#374151] hover:bg-[#f3f4f6] hover:text-[#111827]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <i className={`fa-solid fa-user-shield w-5 text-base text-center ${isActive ? "text-white" : "text-[#6b7280]"}`} />
                  <span>Roles</span>
                </>
              )}
            </NavLink>

            <p className="nav-title mt-5 mb-2 pl-3 text-xs font-bold text-[#9ca3af]
              uppercase tracking-[0.6px]

              max-[650px]:mt-4
              max-[650px]:mb-2
              max-[650px]:pl-1">
              System
            </p>

            <NavLink
              to="settings"
              className={({ isActive }) =>
                `nav-link flex items-center gap-3 no-underline px-[14px] py-[13px] rounded-[14px] text-[15px] font-medium transition-all duration-[250ms] ease-in-out min-[651px]:max-[1024px]:text-sm min-[651px]:max-[1024px]:px-3 min-[651px]:max-[1024px]:py-3 max-[650px]:w-full max-[650px]:px-[14px] max-[650px]:py-[13px] ${
                  isActive
                    ? "bg-[#111827] text-white shadow-[0_8px_20px_rgba(17,24,39,0.18)]"
                    : "text-[#374151] hover:bg-[#f3f4f6] hover:text-[#111827]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <i className={`fa-solid fa-gear w-5 text-base text-center ${isActive ? "text-white" : "text-[#6b7280]"}`} />
                  <span>Settings</span>
                </>
              )}
            </NavLink>

            <button
              type="button"
              onClick={handleLogout}
              className="nav-link logout flex items-center gap-3 w-full px-[14px] py-[13px] rounded-[14px] text-[15px] font-medium transition-all duration-[250ms] ease-in-out min-[651px]:max-[1024px]:text-sm min-[651px]:max-[1024px]:px-3 min-[651px]:max-[1024px]:py-3 max-[650px]:w-full max-[650px]:px-[14px] max-[650px]:py-[13px] text-[#dc2626] hover:bg-[#fee2e2] hover:text-[#b91c1c] border-0 bg-transparent cursor-pointer text-left"
            >
              <i className="fa-solid fa-right-from-bracket w-5 text-base text-center text-[#dc2626]" />
              <span>Logout</span>
            </button>
          </nav>
        </aside>

        {/* MAIN */}
        <main className="main-content flex-1 h-screen overflow-y-auto p-9

          max-[650px]:w-full
          max-[650px]:h-auto
          max-[650px]:min-h-[calc(100vh-75px)]
          max-[650px]:overflow-y-visible
          max-[650px]:px-[18px]
          max-[650px]:py-6

          min-[651px]:max-[1024px]:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default NavAdmin