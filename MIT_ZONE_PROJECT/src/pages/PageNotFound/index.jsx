import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#202020] via-[#3f3f3f] to-[#111827] px-4 py-10">
      {/* Background decoration */}
      <div className="absolute left-[-120px] top-[-120px] h-[300px] w-[300px] rounded-full bg-[#1683f3]/20 blur-[90px]"></div>
      <div className="absolute bottom-[-120px] right-[-120px] h-[320px] w-[320px] rounded-full bg-[#facc15]/20 blur-[100px]"></div>
      <div className="absolute right-[18%] top-[15%] h-[120px] w-[120px] rounded-full bg-white/10 blur-[60px]"></div>

      <div className="relative z-10 w-full max-w-[920px] text-center text-white">
        {/* 404 IMAGE */}
        <div className="flex justify-center">
          <div className="rounded-[28px] bg-white/10 p-3 shadow-[0_25px_80px_rgba(0,0,0,0.35)] backdrop-blur-md">
            <img
              src="https://img.freepik.com/free-vector/hand-drawn-404-error_23-2147746234.jpg?semt=ais_hybrid&w=740&q=80"
              alt="404 Error"
              className="w-[390px] max-w-full rounded-[22px] object-contain shadow-[0_12px_35px_rgba(0,0,0,0.25)] max-[768px]:w-[330px] max-[480px]:w-[270px]"
            />
          </div>
        </div>

        {/* TITLE */}
        <h1 className="mx-auto mt-8 max-w-[850px] text-[40px] font-extrabold leading-tight tracking-[-0.8px] text-white drop-shadow-sm max-[768px]:text-[30px] max-[480px]:text-[24px]">
          Sorry, we couldn’t find the page you need!
        </h1>

        <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-7 text-white/75 max-[480px]:text-[14px]">
          The page may have been moved, deleted, or the URL may be incorrect.
          Please return to the homepage or contact support.
        </p>

        {/* BUTTON AREA */}
        <div className="mt-9 flex items-center justify-center gap-8 max-[700px]:flex-col max-[700px]:gap-5">
          {/* HOME BUTTON */}
          <div className="text-center">
            <p className="mb-3 text-[14px] font-medium text-white/80">
              Back to MIT Zone homepage
            </p>

            <Link
              to="/"
              className="group flex h-[62px] w-[250px] items-center justify-center rounded-2xl bg-white text-[25px] font-extrabold italic tracking-[1px] text-[#111827] no-underline shadow-[0_15px_35px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_20px_45px_rgba(0,0,0,0.35)] max-[480px]:h-[56px] max-[480px]:w-[220px] max-[480px]:text-[22px]"
            >
              MIT
              <span className="text-[rgb(234,29,40)]">Z</span>
              <span className="text-[rgb(8,162,232)]">O</span>
              <span className="text-[rgb(255,193,7)]">N</span>
              <span className="text-[rgb(34,197,94)]">E</span>
            </Link>
          </div>

          {/* SUPPORT BUTTON */}
          <div className="text-center">
            <p className="mb-3 text-[14px] font-medium text-white/80">
              Customer support (8:00 AM - 9:30 PM)
            </p>

            <a
              href="tel:1900969642"
              className="flex h-[62px] w-[250px] items-center justify-center rounded-2xl bg-[#1683f3] text-[23px] font-extrabold text-white no-underline shadow-[0_15px_35px_rgba(22,131,243,0.35)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-[#0f73dc] hover:shadow-[0_20px_45px_rgba(22,131,243,0.5)] max-[480px]:h-[56px] max-[480px]:w-[220px] max-[480px]:text-[20px]"
            >
              1900.9696.42
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;