import React, { useEffect } from 'react'

const HeroCarouselBanner = () => {
  useEffect(() => {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");

    let currentIndex = 0;

    function showSlide(index) {
      slides.forEach((slide) => {
        slide.classList.add("hidden");
        slide.classList.remove("block");
      });

      dots.forEach((dot) => {
        dot.classList.remove("bg-[#4da3ff]");
        dot.classList.add("bg-[#cfcfcf]");
      });

      slides[index].classList.remove("hidden");
      slides[index].classList.add("block");

      dots[index].classList.remove("bg-[#cfcfcf]");
      dots[index].classList.add("bg-[#4da3ff]");
    }

    function handleNext() {
      currentIndex++;
      if (currentIndex >= slides.length) {
        currentIndex = 0;
      }
      showSlide(currentIndex);
    }

    function handlePrev() {
      currentIndex--;
      if (currentIndex < 0) {
        currentIndex = slides.length - 1;
      }
      showSlide(currentIndex);
    }

    nextBtn.addEventListener("click", handleNext);
    prevBtn.addEventListener("click", handlePrev);

    dots.forEach((dot, index) => {
      dot.addEventListener("click", function () {
        currentIndex = index;
        showSlide(currentIndex);
      });
    });

    const autoSlide = setInterval(function () {
      currentIndex++;
      if (currentIndex >= slides.length) {
        currentIndex = 0;
      }
      showSlide(currentIndex);
    }, 3000);

    return () => {
      clearInterval(autoSlide);
      nextBtn.removeEventListener("click", handleNext);
      prevBtn.removeEventListener("click", handlePrev);
    };
  }, []);

  return (
    <div className="w-full bg-[#f1f1f1] font-sans mt-17">
      <div className="relative w-full h-[450px] overflow-hidden rounded-2xl">

        <div className="slide active block w-full h-full">
          <img
            src="https://cdnv2.tgdd.vn/mwg-static/topzone/Banner/84/63/846311e3507964af770735496ceadc08.png"
            alt="Banner 1"
            className="block w-full h-full object-cover"
          />
        </div>

        <div className="slide hidden w-full h-full">
          <img
            src="https://cdnv2.tgdd.vn/mwg-static/topzone/Banner/f9/b7/f9b7a091cd1f477eac52511fab034b34.png"
            alt="Banner 2"
            className="block w-full h-full object-cover"
          />
        </div>

        <div className="slide hidden w-full h-full">
          <img
            src="https://cdnv2.tgdd.vn/mwg-static/topzone/Banner/53/d4/53d45706cddd502218a890088f85c079.png"
            alt="Banner 3"
            className="block w-full h-full object-cover"
          />
        </div>

        <button
          className="prev absolute left-5 top-1/2 z-10 flex h-[52px] w-[52px] -translate-y-1/2 items-center justify-center rounded-full border-none bg-[rgba(80,80,80,0.8)] text-2xl text-white cursor-pointer"
        >
          &#10094;
        </button>

        <button
          className="next absolute right-5 top-1/2 z-10 flex h-[52px] w-[52px] -translate-y-1/2 items-center justify-center rounded-full border-none bg-[rgba(80,80,80,0.8)] text-2xl text-white cursor-pointer"
        >
          &#10095;
        </button>

        <div className="dots absolute bottom-[10px] left-1/2 z-10 flex -translate-x-1/2 gap-[8px]">
          <span className="dot active h-2.5 w-2.5 rounded-full bg-[#4da3ff] cursor-pointer"></span>
          <span className="dot h-2.5 w-2.5 rounded-full bg-[#cfcfcf] cursor-pointer"></span>
          <span className="dot h-2.5 w-2.5 rounded-full bg-[#cfcfcf] cursor-pointer"></span>
        </div>
      </div>
    </div>
  )
}

export default HeroCarouselBanner