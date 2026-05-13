import React, { useEffect, useRef, useState } from "react";

const VideoHeadphoneCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoSlideRef = useRef(null);
  const videoRefs = useRef([]);

  const resetAutoSlide = () => {
    clearInterval(autoSlideRef.current);

    autoSlideRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        if (prevIndex >= 5) {
          return 0;
        }

        return prevIndex + 1;
      });
    }, 4000);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => {
      if (prevIndex >= 5) {
        return 0;
      }

      return prevIndex + 1;
    });

    resetAutoSlide();
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => {
      if (prevIndex <= 0) {
        return 5;
      }

      return prevIndex - 1;
    });

    resetAutoSlide();
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
    resetAutoSlide();
  };

  useEffect(() => {
    autoSlideRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        if (prevIndex >= 5) {
          return 0;
        }

        return prevIndex + 1;
      });
    }, 4000);

    return () => {
      clearInterval(autoSlideRef.current);
    };
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) {
        return;
      }

      if (index === currentIndex) {
        video.currentTime = 0;
        video.play();
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [currentIndex]);

  return (
    <section className="w-full bg-[#3e3e3f] mt-[60px] py-[34px] max-[1024px]:py-7 max-[768px]:py-[22px]">
      <div className="max-w-[1180px] mx-auto px-4 max-[768px]:px-3">
        <div className="video_carousel w-full h-[330px] mx-auto relative overflow-hidden rounded-3xl bg-black shadow-[0_18px_45px_rgba(0,0,0,0.22)] max-[1024px]:h-[310px] max-[768px]:h-[390px] max-[768px]:rounded-[18px] max-[480px]:h-[340px]">

          {/* SLIDE 1 */}
          <div
            className={
              currentIndex === 0
                ? "video_slide active absolute inset-0 w-full h-full block"
                : "video_slide absolute inset-0 w-full h-full hidden"
            }
          >
            <video
              ref={(element) => {
                videoRefs.current[0] = element;
              }}
              className="w-full h-full object-cover block"
              muted
              autoPlay
              loop
              playsInline
            >
              <source
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                type="video/mp4"
              />
            </video>

            <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.36)_48%,rgba(0,0,0,0.78)_100%)] max-[768px]:bg-[linear-gradient(180deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.36)_45%,rgba(0,0,0,0.86)_100%)]"></div>

            <div className="absolute inset-0 z-[2] text-white">
              <div className="absolute top-6 left-[52px] flex items-center gap-[14px] max-[1024px]:left-10 max-[768px]:top-5 max-[768px]:left-5">
                <span className="text-white text-[25px] font-bold italic tracking-[-1.2px] leading-none max-[768px]:text-[21px]">
                  MIT
                  <span className="text-[#ff1c1c]">Z</span>
                  <span className="text-[#00c853]">O</span>
                  <span className="text-[#00b8ff]">N</span>
                  <span className="text-[#ff1aa8]">E</span>
                </span>

                <span className="w-px h-[34px] bg-white/60 max-[768px]:h-[29px]"></span>

                <div className="flex flex-col items-center">
                  <span className="text-[23px] leading-none mb-[3px] max-[768px]:text-[21px]">
                    
                  </span>

                  <span className="text-white text-[8px] font-semibold leading-[1.08] text-center">
                    Premium
                    <br />
                    Reseller
                  </span>
                </div>
              </div>

              <div className="absolute left-1/2 bottom-[55px] -translate-x-1/2 w-[82%] max-w-[820px] text-center max-[768px]:bottom-[62px] max-[768px]:w-[86%]">
                <span className="inline-block mb-[10px] text-white/80 text-[13px] font-medium tracking-[2.4px] uppercase max-[768px]:text-[11px] max-[768px]:tracking-[1.8px]">
                  Latest Flagship Collection
                </span>

                <h1 className="text-white text-[44px] font-bold leading-[1.05] tracking-[-1.4px] mb-3 max-[1024px]:text-4xl max-[768px]:text-[30px] max-[768px]:tracking-[-0.8px] max-[480px]:text-[26px]">
                  iPhone 17 Series
                </h1>

                <p className="max-w-[680px] mx-auto text-white/80 text-[15px] font-normal leading-[1.55] max-[1024px]:text-sm max-[768px]:text-[13px] max-[768px]:leading-[1.5] max-[480px]:text-xs">
                  Explore the newest iPhone experience with a cleaner design,
                  powerful performance, and premium display quality.
                </p>
              </div>
            </div>
          </div>

          {/* SLIDE 2 */}
          <div
            className={
              currentIndex === 1
                ? "video_slide active absolute inset-0 w-full h-full block"
                : "video_slide absolute inset-0 w-full h-full hidden"
            }
          >
            <video
              ref={(element) => {
                videoRefs.current[1] = element;
              }}
              className="w-full h-full object-cover block"
              muted
              autoPlay
              loop
              playsInline
            >
              <source
                src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
                type="video/mp4"
              />
            </video>

            <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.36)_48%,rgba(0,0,0,0.78)_100%)] max-[768px]:bg-[linear-gradient(180deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.36)_45%,rgba(0,0,0,0.86)_100%)]"></div>

            <div className="absolute inset-0 z-[2] text-white">
              <div className="absolute top-6 left-[52px] flex items-center gap-[14px] max-[1024px]:left-10 max-[768px]:top-5 max-[768px]:left-5">
                <span className="text-white text-[25px] font-bold italic tracking-[-1.2px] leading-none max-[768px]:text-[21px]">
                  MIT
                  <span className="text-[#ff1c1c]">Z</span>
                  <span className="text-[#00c853]">O</span>
                  <span className="text-[#00b8ff]">N</span>
                  <span className="text-[#ff1aa8]">E</span>
                </span>

                <span className="w-px h-[34px] bg-white/60 max-[768px]:h-[29px]"></span>

                <div className="flex flex-col items-center">
                  <span className="text-[23px] leading-none mb-[3px] max-[768px]:text-[21px]">
                    
                  </span>

                  <span className="text-white text-[8px] font-semibold leading-[1.08] text-center">
                    Premium
                    <br />
                    Reseller
                  </span>
                </div>
              </div>

              <div className="absolute left-1/2 bottom-[55px] -translate-x-1/2 w-[82%] max-w-[820px] text-center max-[768px]:bottom-[62px] max-[768px]:w-[86%]">
                <span className="inline-block mb-[10px] text-white/80 text-[13px] font-medium tracking-[2.4px] uppercase max-[768px]:text-[11px] max-[768px]:tracking-[1.8px]">
                  Ultra Slim Design
                </span>

                <h1 className="text-white text-[44px] font-bold leading-[1.05] tracking-[-1.4px] mb-3 max-[1024px]:text-4xl max-[768px]:text-[30px] max-[768px]:tracking-[-0.8px] max-[480px]:text-[26px]">
                  iPhone Air Series
                </h1>

                <p className="max-w-[680px] mx-auto text-white/80 text-[15px] font-normal leading-[1.55] max-[1024px]:text-sm max-[768px]:text-[13px] max-[768px]:leading-[1.5] max-[480px]:text-xs">
                  Lightweight, elegant, and made for users who want a thinner
                  iPhone without losing everyday performance.
                </p>
              </div>
            </div>
          </div>

          {/* SLIDE 3 */}
          <div
            className={
              currentIndex === 2
                ? "video_slide active absolute inset-0 w-full h-full block"
                : "video_slide absolute inset-0 w-full h-full hidden"
            }
          >
            <video
              ref={(element) => {
                videoRefs.current[2] = element;
              }}
              className="w-full h-full object-cover block"
              muted
              autoPlay
              loop
              playsInline
            >
              <source
                src="https://media.w3.org/2010/05/sintel/trailer.mp4"
                type="video/mp4"
              />
            </video>

            <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.36)_48%,rgba(0,0,0,0.78)_100%)] max-[768px]:bg-[linear-gradient(180deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.36)_45%,rgba(0,0,0,0.86)_100%)]"></div>

            <div className="absolute inset-0 z-[2] text-white">
              <div className="absolute top-6 left-[52px] flex items-center gap-[14px] max-[1024px]:left-10 max-[768px]:top-5 max-[768px]:left-5">
                <span className="text-white text-[25px] font-bold italic tracking-[-1.2px] leading-none max-[768px]:text-[21px]">
                  MIT
                  <span className="text-[#ff1c1c]">Z</span>
                  <span className="text-[#00c853]">O</span>
                  <span className="text-[#00b8ff]">N</span>
                  <span className="text-[#ff1aa8]">E</span>
                </span>

                <span className="w-px h-[34px] bg-white/60 max-[768px]:h-[29px]"></span>

                <div className="flex flex-col items-center">
                  <span className="text-[23px] leading-none mb-[3px] max-[768px]:text-[21px]">
                    
                  </span>

                  <span className="text-white text-[8px] font-semibold leading-[1.08] text-center">
                    Premium
                    <br />
                    Reseller
                  </span>
                </div>
              </div>

              <div className="absolute left-1/2 bottom-[55px] -translate-x-1/2 w-[82%] max-w-[820px] text-center max-[768px]:bottom-[62px] max-[768px]:w-[86%]">
                <span className="inline-block mb-[10px] text-white/80 text-[13px] font-medium tracking-[2.4px] uppercase max-[768px]:text-[11px] max-[768px]:tracking-[1.8px]">
                  Smart Choice
                </span>

                <h1 className="text-white text-[44px] font-bold leading-[1.05] tracking-[-1.4px] mb-3 max-[1024px]:text-4xl max-[768px]:text-[30px] max-[768px]:tracking-[-0.8px] max-[480px]:text-[26px]">
                  iPhone 16 Series
                </h1>

                <p className="max-w-[680px] mx-auto text-white/80 text-[15px] font-normal leading-[1.55] max-[1024px]:text-sm max-[768px]:text-[13px] max-[768px]:leading-[1.5] max-[480px]:text-xs">
                  A balanced choice for camera quality, smooth performance, and
                  long-term everyday use.
                </p>
              </div>
            </div>
          </div>

          {/* SLIDE 4 */}
          <div
            className={
              currentIndex === 3
                ? "video_slide active absolute inset-0 w-full h-full block"
                : "video_slide absolute inset-0 w-full h-full hidden"
            }
          >
            <video
              ref={(element) => {
                videoRefs.current[3] = element;
              }}
              className="w-full h-full object-cover block"
              muted
              autoPlay
              loop
              playsInline
            >
              <source
                src="https://media.w3.org/2010/05/bunny/movie.mp4"
                type="video/mp4"
              />
            </video>

            <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.36)_48%,rgba(0,0,0,0.78)_100%)] max-[768px]:bg-[linear-gradient(180deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.36)_45%,rgba(0,0,0,0.86)_100%)]"></div>

            <div className="absolute inset-0 z-[2] text-white">
              <div className="absolute top-6 left-[52px] flex items-center gap-[14px] max-[1024px]:left-10 max-[768px]:top-5 max-[768px]:left-5">
                <span className="text-white text-[25px] font-bold italic tracking-[-1.2px] leading-none max-[768px]:text-[21px]">
                  MIT
                  <span className="text-[#ff1c1c]">Z</span>
                  <span className="text-[#00c853]">O</span>
                  <span className="text-[#00b8ff]">N</span>
                  <span className="text-[#ff1aa8]">E</span>
                </span>

                <span className="w-px h-[34px] bg-white/60 max-[768px]:h-[29px]"></span>

                <div className="flex flex-col items-center">
                  <span className="text-[23px] leading-none mb-[3px] max-[768px]:text-[21px]">
                    
                  </span>

                  <span className="text-white text-[8px] font-semibold leading-[1.08] text-center">
                    Premium
                    <br />
                    Reseller
                  </span>
                </div>
              </div>

              <div className="absolute left-1/2 bottom-[55px] -translate-x-1/2 w-[82%] max-w-[820px] text-center max-[768px]:bottom-[62px] max-[768px]:w-[86%]">
                <span className="inline-block mb-[10px] text-white/80 text-[13px] font-medium tracking-[2.4px] uppercase max-[768px]:text-[11px] max-[768px]:tracking-[1.8px]">
                  Premium Value
                </span>

                <h1 className="text-white text-[44px] font-bold leading-[1.05] tracking-[-1.4px] mb-3 max-[1024px]:text-4xl max-[768px]:text-[30px] max-[768px]:tracking-[-0.8px] max-[480px]:text-[26px]">
                  iPhone 15 Series
                </h1>

                <p className="max-w-[680px] mx-auto text-white/80 text-[15px] font-normal leading-[1.55] max-[1024px]:text-sm max-[768px]:text-[13px] max-[768px]:leading-[1.5] max-[480px]:text-xs">
                  Modern design, strong performance, and excellent value for
                  users who want a premium iPhone experience.
                </p>
              </div>
            </div>
          </div>

          {/* SLIDE 5 */}
          <div
            className={
              currentIndex === 4
                ? "video_slide active absolute inset-0 w-full h-full block"
                : "video_slide absolute inset-0 w-full h-full hidden"
            }
          >
            <video
              ref={(element) => {
                videoRefs.current[4] = element;
              }}
              className="w-full h-full object-cover block"
              muted
              autoPlay
              loop
              playsInline
            >
              <source
                src="https://media.w3.org/2010/05/video/movie_300.mp4"
                type="video/mp4"
              />
            </video>

            <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.36)_48%,rgba(0,0,0,0.78)_100%)] max-[768px]:bg-[linear-gradient(180deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.36)_45%,rgba(0,0,0,0.86)_100%)]"></div>

            <div className="absolute inset-0 z-[2] text-white">
              <div className="absolute top-6 left-[52px] flex items-center gap-[14px] max-[1024px]:left-10 max-[768px]:top-5 max-[768px]:left-5">
                <span className="text-white text-[25px] font-bold italic tracking-[-1.2px] leading-none max-[768px]:text-[21px]">
                  MIT
                  <span className="text-[#ff1c1c]">Z</span>
                  <span className="text-[#00c853]">O</span>
                  <span className="text-[#00b8ff]">N</span>
                  <span className="text-[#ff1aa8]">E</span>
                </span>

                <span className="w-px h-[34px] bg-white/60 max-[768px]:h-[29px]"></span>

                <div className="flex flex-col items-center">
                  <span className="text-[23px] leading-none mb-[3px] max-[768px]:text-[21px]">
                    
                  </span>

                  <span className="text-white text-[8px] font-semibold leading-[1.08] text-center">
                    Premium
                    <br />
                    Reseller
                  </span>
                </div>
              </div>

              <div className="absolute left-1/2 bottom-[55px] -translate-x-1/2 w-[82%] max-w-[820px] text-center max-[768px]:bottom-[62px] max-[768px]:w-[86%]">
                <span className="inline-block mb-[10px] text-white/80 text-[13px] font-medium tracking-[2.4px] uppercase max-[768px]:text-[11px] max-[768px]:tracking-[1.8px]">
                  Reliable Performance
                </span>

                <h1 className="text-white text-[44px] font-bold leading-[1.05] tracking-[-1.4px] mb-3 max-[1024px]:text-4xl max-[768px]:text-[30px] max-[768px]:tracking-[-0.8px] max-[480px]:text-[26px]">
                  iPhone 14 Series
                </h1>

                <p className="max-w-[680px] mx-auto text-white/80 text-[15px] font-normal leading-[1.55] max-[1024px]:text-sm max-[768px]:text-[13px] max-[768px]:leading-[1.5] max-[480px]:text-xs">
                  Still powerful, smooth, and reliable for daily tasks, photos,
                  videos, and entertainment.
                </p>
              </div>
            </div>
          </div>

          {/* SLIDE 6 */}
          <div
            className={
              currentIndex === 5
                ? "video_slide active absolute inset-0 w-full h-full block"
                : "video_slide absolute inset-0 w-full h-full hidden"
            }
          >
            <video
              ref={(element) => {
                videoRefs.current[5] = element;
              }}
              className="w-full h-full object-cover block"
              muted
              autoPlay
              loop
              playsInline
            >
              <source
                src="https://media.w3.org/2010/05/video/movie_300.webm"
                type="video/webm"
              />
            </video>

            <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.36)_48%,rgba(0,0,0,0.78)_100%)] max-[768px]:bg-[linear-gradient(180deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.36)_45%,rgba(0,0,0,0.86)_100%)]"></div>

            <div className="absolute inset-0 z-[2] text-white">
              <div className="absolute top-6 left-[52px] flex items-center gap-[14px] max-[1024px]:left-10 max-[768px]:top-5 max-[768px]:left-5">
                <span className="text-white text-[25px] font-bold italic tracking-[-1.2px] leading-none max-[768px]:text-[21px]">
                  MIT
                  <span className="text-[#ff1c1c]">Z</span>
                  <span className="text-[#00c853]">O</span>
                  <span className="text-[#00b8ff]">N</span>
                  <span className="text-[#ff1aa8]">E</span>
                </span>

                <span className="w-px h-[34px] bg-white/60 max-[768px]:h-[29px]"></span>

                <div className="flex flex-col items-center">
                  <span className="text-[23px] leading-none mb-[3px] max-[768px]:text-[21px]">
                    
                  </span>

                  <span className="text-white text-[8px] font-semibold leading-[1.08] text-center">
                    Premium
                    <br />
                    Reseller
                  </span>
                </div>
              </div>

              <div className="absolute left-1/2 bottom-[55px] -translate-x-1/2 w-[82%] max-w-[820px] text-center max-[768px]:bottom-[62px] max-[768px]:w-[86%]">
                <span className="inline-block mb-[10px] text-white/80 text-[13px] font-medium tracking-[2.4px] uppercase max-[768px]:text-[11px] max-[768px]:tracking-[1.8px]">
                  Affordable Apple Experience
                </span>

                <h1 className="text-white text-[44px] font-bold leading-[1.05] tracking-[-1.4px] mb-3 max-[1024px]:text-4xl max-[768px]:text-[30px] max-[768px]:tracking-[-0.8px] max-[480px]:text-[26px]">
                  iPhone 13 Series
                </h1>

                <p className="max-w-[680px] mx-auto text-white/80 text-[15px] font-normal leading-[1.55] max-[1024px]:text-sm max-[768px]:text-[13px] max-[768px]:leading-[1.5] max-[480px]:text-xs">
                  A friendly entry point into the Apple ecosystem with solid
                  performance and a familiar premium design.
                </p>
              </div>
            </div>
          </div>

          {/* BUTTONS */}
          <button
            className="absolute top-1/2 left-6 z-[5] -translate-y-1/2 w-11 h-11 border border-white/15 rounded-full bg-[rgba(20,22,24,0.72)] backdrop-blur-[8px] text-white text-[23px] font-light cursor-pointer flex items-center justify-center transition duration-300 hover:bg-white/15 hover:border-white/30 max-[1024px]:left-[18px] max-[1024px]:w-10 max-[1024px]:h-10 max-[1024px]:text-[21px] max-[768px]:left-3 max-[768px]:w-[38px] max-[768px]:h-[38px] max-[768px]:text-[19px] max-[480px]:w-[34px] max-[480px]:h-[34px] max-[480px]:text-lg"
            type="button"
            onClick={prevSlide}
          >
            &#8592;
          </button>

          <button
            className="absolute top-1/2 right-6 z-[5] -translate-y-1/2 w-11 h-11 border border-white/15 rounded-full bg-[rgba(20,22,24,0.72)] backdrop-blur-[8px] text-white text-[23px] font-light cursor-pointer flex items-center justify-center transition duration-300 hover:bg-white/15 hover:border-white/30 max-[1024px]:right-[18px] max-[1024px]:w-10 max-[1024px]:h-10 max-[1024px]:text-[21px] max-[768px]:right-3 max-[768px]:w-[38px] max-[768px]:h-[38px] max-[768px]:text-[19px] max-[480px]:w-[34px] max-[480px]:h-[34px] max-[480px]:text-lg"
            type="button"
            onClick={nextSlide}
          >
            &#8594;
          </button>

          {/* DOTS */}
          <div className="absolute left-1/2 bottom-[22px] z-[6] -translate-x-1/2 flex items-center gap-[9px]">
            <span
              className={
                currentIndex === 0
                  ? "w-6 h-[7px] rounded-full bg-white cursor-pointer transition duration-300"
                  : "w-[7px] h-[7px] rounded-full bg-white/40 cursor-pointer transition duration-300"
              }
              onClick={() => goToSlide(0)}
            ></span>

            <span
              className={
                currentIndex === 1
                  ? "w-6 h-[7px] rounded-full bg-white cursor-pointer transition duration-300"
                  : "w-[7px] h-[7px] rounded-full bg-white/40 cursor-pointer transition duration-300"
              }
              onClick={() => goToSlide(1)}
            ></span>

            <span
              className={
                currentIndex === 2
                  ? "w-6 h-[7px] rounded-full bg-white cursor-pointer transition duration-300"
                  : "w-[7px] h-[7px] rounded-full bg-white/40 cursor-pointer transition duration-300"
              }
              onClick={() => goToSlide(2)}
            ></span>

            <span
              className={
                currentIndex === 3
                  ? "w-6 h-[7px] rounded-full bg-white cursor-pointer transition duration-300"
                  : "w-[7px] h-[7px] rounded-full bg-white/40 cursor-pointer transition duration-300"
              }
              onClick={() => goToSlide(3)}
            ></span>

            <span
              className={
                currentIndex === 4
                  ? "w-6 h-[7px] rounded-full bg-white cursor-pointer transition duration-300"
                  : "w-[7px] h-[7px] rounded-full bg-white/40 cursor-pointer transition duration-300"
              }
              onClick={() => goToSlide(4)}
            ></span>

            <span
              className={
                currentIndex === 5
                  ? "w-6 h-[7px] rounded-full bg-white cursor-pointer transition duration-300"
                  : "w-[7px] h-[7px] rounded-full bg-white/40 cursor-pointer transition duration-300"
              }
              onClick={() => goToSlide(5)}
            ></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoHeadphoneCarousel;