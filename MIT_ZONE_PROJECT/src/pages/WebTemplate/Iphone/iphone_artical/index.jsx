import React, { useState } from "react";

const IphoneArticle = () => {
  const [tocCollapsed, setTocCollapsed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleReadMore = () => {
    if (expanded) {
      setExpanded(false);

      setTimeout(() => {
        const articleTop = document.getElementById("articleTop");

        if (articleTop) {
          articleTop.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 0);
    } else {
      setExpanded(true);
    }
  };

  const h2Class =
    "text-white text-2xl font-extrabold leading-[1.3] mb-3 max-[768px]:text-[21px] max-[480px]:text-xl";

  const h3Class =
    "text-white text-[19px] font-extrabold leading-[1.35] mt-[18px] mb-[10px] max-[768px]:text-[17px] max-[480px]:text-base";

  const pClass =
    "text-[#f1f1f1] text-base leading-[1.65] font-normal mb-3 max-[768px]:text-[15px]";

  const imgClass = "w-full block my-[14px] mb-[18px] object-cover";

  const tableWrapClass = "w-full overflow-x-auto my-[14px] mb-[18px]";

  const tableClass =
    "w-full border-collapse text-white text-sm leading-[1.45] max-[768px]:min-w-[680px] max-[768px]:text-[13px]";

  const thClass =
    "border border-white/75 py-2 px-[10px] text-left align-top bg-[#ffff00] text-white font-extrabold";

  const tdClass =
    "border border-white/75 py-2 px-[10px] text-left align-top bg-transparent text-white";

  const liClass =
    "text-[#f1f1f1] text-base leading-[1.65] mb-[6px] max-[768px]:text-[15px]";

  const tocMainLink =
    "inline-block text-[#1683f3] text-base leading-[1.45] no-underline hover:underline max-[768px]:text-[15px] max-[480px]:text-[14.5px]";

  const tocSubLink =
    "text-[#1683f3] text-[15.5px] leading-[1.45] no-underline hover:underline max-[768px]:text-[14.5px] max-[480px]:text-sm";

  return (
    <main className="w-full min-h-screen bg-[#3e3e3f] pt-[22px] pb-[70px] max-[768px]:pt-[18px] max-[768px]:pb-[50px] font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-white">
      <section
        id="articleTop"
        className="max-w-[760px] mx-auto px-4 max-[768px]:max-w-full max-[768px]:px-[14px]"
      >
        {/* INTRO */}
        <p className="text-[#f2f2f2] text-base leading-[1.65] font-normal mb-4 max-[768px]:text-[15px] max-[768px]:leading-[1.6]">
          <a href="#" className="text-[#1683f3] no-underline hover:underline">
            iPhone
          </a>{" "}
          is Apple’s premium smartphone line, designed and marketed by Apple
          Inc. It runs on Apple’s exclusive iOS operating system, known for
          strong security, smooth performance, long software support, and a
          closed ecosystem. This article will help you understand iPhone more
          clearly, from its main highlights and product lines to buying tips
          that suit your needs and budget.
        </p>

        {/* TABLE OF CONTENTS */}
        <div className="w-full bg-[#eafcff] rounded overflow-hidden mt-[14px] mb-[26px]">
          <div className="min-h-12 pt-[14px] px-4 pb-2 flex items-center justify-between max-[768px]:pt-3 max-[768px]:px-[14px] max-[768px]:pb-2">
            <h3 className="text-[#333] text-base font-bold leading-5">
              Main contents
            </h3>

            <button
              onClick={() => setTocCollapsed(!tocCollapsed)}
              className="w-8 h-8 border-0 bg-transparent text-[#333] cursor-pointer flex items-center justify-center"
              type="button"
            >
              <i
                className={`fa-solid fa-chevron-down text-sm transition duration-300 ${
                  tocCollapsed ? "rotate-180" : ""
                }`}
              ></i>
            </button>
          </div>

          {!tocCollapsed && (
            <div className="px-4 pb-[18px] max-[768px]:px-[14px] max-[768px]:pb-4">
              <div className="mb-2">
                <a href="#section-1" className={tocMainLink}>
                  1. What is iPhone? The history of Apple and iPhone
                </a>
              </div>

              <div className="mb-2">
                <a href="#section-2" className={tocMainLink}>
                  2. What makes iPhone different?
                </a>

                <ul className="list-disc list-outside ml-[30px] mt-1 max-[480px]:ml-[22px]">
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-2-1" className={tocSubLink}>
                      iOS is developed specifically by Apple
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-2-2" className={tocSubLink}>
                      Strong optimization between chip, software, and features
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-2-3" className={tocSubLink}>
                      Security and privacy are strongly emphasized
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-2-4" className={tocSubLink}>
                      A tightly connected ecosystem
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-2-5" className={tocSubLink}>
                      Camera and imaging experience are continuously improved
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-2-6" className={tocSubLink}>
                      Refined design and high durability
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-2-7" className={tocSubLink}>
                      Personalized Apple Intelligence on iPhone
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-2-8" className={tocSubLink}>
                      Good resale value and long-term usability
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mb-2">
                <a href="#section-3" className={tocMainLink}>
                  3. iPhone lines released from 2015 to 2026
                </a>

                <ul className="list-disc list-outside ml-[30px] mt-1 max-[480px]:ml-[22px]">
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-3-1" className={tocSubLink}>
                      Standard iPhone
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-3-2" className={tocSubLink}>
                      iPhone Plus
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-3-3" className={tocSubLink}>
                      iPhone Pro
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-3-4" className={tocSubLink}>
                      iPhone Pro Max
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-3-5" className={tocSubLink}>
                      iPhone mini
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-3-6" className={tocSubLink}>
                      iPhone SE
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-3-7" className={tocSubLink}>
                      iPhone e
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-3-8" className={tocSubLink}>
                      iPhone Air
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mb-2">
                <a href="#section-4" className={tocMainLink}>
                  4. Types of iPhones on the current market
                </a>

                <ul className="list-disc list-outside ml-[30px] mt-1 max-[480px]:ml-[22px]">
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-4-1" className={tocSubLink}>
                      Official genuine products
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-4-2" className={tocSubLink}>
                      International products
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-4-3" className={tocSubLink}>
                      Locked iPhones
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-4-4" className={tocSubLink}>
                      Used and brand-new iPhones
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mb-2">
                <a href="#section-5" className={tocMainLink}>
                  5. iPhone iOS vs Android: which operating system should you
                  choose?
                </a>
              </div>

              <div className="mb-2">
                <a href="#section-6" className={tocMainLink}>
                  6. How to choose the right iPhone for your needs and budget
                </a>

                <ul className="list-disc list-outside ml-[30px] mt-1 max-[480px]:ml-[22px]">
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-6-1" className={tocSubLink}>
                      For basic daily use
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-6-2" className={tocSubLink}>
                      For photography and video recording
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-6-3" className={tocSubLink}>
                      For gaming and heavy tasks
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-6-4" className={tocSubLink}>
                      For large screen and long battery life
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-6-5" className={tocSubLink}>
                      For compact and easy-to-hold design
                    </a>
                  </li>
                  <li className="text-[#1683f3] mb-[3px]">
                    <a href="#section-6-6" className={tocSubLink}>
                      Choosing by budget
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mb-2">
                <a href="#section-7" className={tocMainLink}>
                  7. How to check an official iPhone before buying
                </a>
              </div>

              <div className="mb-2">
                <a href="#section-8" className={tocMainLink}>
                  8. Where should you buy a reliable iPhone at a good price?
                </a>
              </div>

              <div className="mb-2">
                <a href="#section-9" className={tocMainLink}>
                  9. Basic iPhone guide for beginners
                </a>
              </div>

              <div className="mb-2">
                <a href="#section-10" className={tocMainLink}>
                  10. Frequently asked questions about iPhone
                </a>
              </div>
            </div>
          )}
        </div>

        {/* READ MORE AREA */}
        <div
          className={`relative overflow-hidden transition-[max-height] duration-[450ms] ease ${
            expanded
              ? "max-h-none"
              : "max-h-[1650px] max-[768px]:max-h-[1350px] max-[480px]:max-h-[1150px]"
          }`}
        >
          <article className="mt-[14px]">
            {/* SECTION 1 */}
            <section id="section-1" className="mb-[30px]">
              <h2 className={h2Class}>
                1. What is iPhone? The history of Apple and iPhone
              </h2>

              <p className={pClass}>
                Apple is an American technology company founded in 1976. Over
                time, it has become one of the most influential technology
                brands in the world. Apple built its identity by combining
                hardware, software, and services into one connected ecosystem,
                creating a smooth and easy-to-use experience for customers.
              </p>

              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-3.jpg"
                alt="Apple history timeline"
              />

              <p className={pClass}>
                The first iPhone was introduced by Steve Jobs on January 9,
                2007. It combined a phone, a widescreen iPod, and an Internet
                communication device into one product. Since then, iPhone has
                continued to improve through many generations, from design and
                display to camera, chip performance, security, and software
                experience.
              </p>

              <p className={pClass}>
                Today, iPhone is one of Apple’s most important product lines. It
                is widely known for iOS, Face ID, Dynamic Island, high-quality
                cameras, powerful A-series chips, the App Store, long-term
                software updates, and strong connection with other Apple
                products.
              </p>
            </section>

            {/* SECTION 2 */}
            <section id="section-2" className="mb-[30px]">
              <h2 className={h2Class}>2. What makes iPhone different?</h2>

              <p className={pClass}>
                iPhone is different not only because of its brand and design,
                but also because Apple develops hardware, software, and services
                together. This tight control helps iPhone deliver stable
                performance, strong security, long software support, and a
                consistent user experience.
              </p>

              <h3 id="section-2-1" className={h3Class}>
                2.1. iOS is developed specifically by Apple
              </h3>

              <p className={pClass}>
                iOS is the operating system created by Apple for iPhone. Because
                Apple controls both iOS and iPhone hardware, the system can be
                optimized more deeply. This helps the phone run smoothly,
                respond quickly, and remain stable even after long-term use.
              </p>

              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-1.jpg"
                alt="iOS versions"
              />

              <h3 id="section-2-2" className={h3Class}>
                2.2. Strong optimization between chip, software, and features
              </h3>

              <p className={pClass}>
                Apple designs its own A-series chips for iPhone. This allows
                better cooperation between processor, software, camera, battery,
                and AI features. As a result, iPhone can deliver high
                performance, better energy efficiency, and long-term support for
                new iOS updates.
              </p>

              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1583516/iphone-1.jpg"
                alt="Apple A-series chip"
              />

              <h3 id="section-2-3" className={h3Class}>
                2.3. Security and privacy are strongly emphasized
              </h3>

              <p className={pClass}>
                Apple treats privacy as a core product value. On iPhone, users
                can control app permissions for location, camera, microphone,
                photos, contacts, and tracking. Many sensitive processes are
                handled directly on the device to reduce unnecessary data
                sharing.
              </p>

              <h3 id="section-2-4" className={h3Class}>
                2.4. A tightly connected ecosystem
              </h3>

              <p className={pClass}>
                iPhone works very well with other Apple devices such as Mac,
                iPad, Apple Watch, and AirPods. Features such as AirDrop,
                Handoff, iCloud, Continuity, and shared clipboard help users
                move between devices more easily.
              </p>

              <h3 id="section-2-5" className={h3Class}>
                2.5. Camera and imaging experience are continuously improved
              </h3>

              <p className={pClass}>
                The iPhone camera system is designed for both simplicity and
                quality. Apple improves image processing, video recording,
                stabilization, low-light photography, and professional features
                across many iPhone generations.
              </p>

              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-4.jpg"
                alt="iPhone camera system"
              />

              <h3 id="section-2-6" className={h3Class}>
                2.6. Refined design and high durability
              </h3>

              <p className={pClass}>
                iPhone is often praised for its build quality, materials, and
                refined finish. Newer models include stronger glass, water
                resistance, aluminum or titanium frames, and improved
                durability. This helps iPhone maintain a premium feel over time.
              </p>

              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-5.jpg"
                alt="iPhone design and durability"
              />

              <h3 id="section-2-7" className={h3Class}>
                2.7. Personalized Apple Intelligence on iPhone
              </h3>

              <p className={pClass}>
                Apple Intelligence is Apple’s personal AI system on supported
                iPhone models. It can help users write, summarize, process
                images, improve Siri interactions, and understand personal
                context. The important point is that Apple designs these
                features with privacy and on-device processing in mind.
              </p>

              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-10.jpg"
                alt="Apple Intelligence on iPhone"
              />

              <h3 id="section-2-8" className={h3Class}>
                2.8. Good resale value and long-term usability
              </h3>

              <p className={pClass}>
                iPhone usually keeps its resale value better than many
                smartphones. It also receives long-term iOS updates, so users
                can keep using the device for many years. This makes iPhone a
                strong choice for people who care about long-term value.
              </p>
            </section>

            {/* SECTION 3 */}
            <section id="section-3" className="mb-[30px]">
              <h2 className={h2Class}>
                3. iPhone lines released from 2015 to 2026
              </h2>

              <div className={tableWrapClass}>
                <table className={tableClass}>
                  <thead>
                    <tr>
                      <th className={thClass}>Release period</th>
                      <th className={thClass}>Product line</th>
                      <th className={thClass}>Main characteristics</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td className={`${tdClass} font-bold`}>2015 - present</td>
                      <td className={tdClass}>Standard iPhone</td>
                      <td className={tdClass}>
                        Balanced performance, design, camera, and price.
                      </td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>2014 - present</td>
                      <td className={tdClass}>iPhone Plus</td>
                      <td className={tdClass}>
                        Larger screen and better battery life.
                      </td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>2019 - present</td>
                      <td className={tdClass}>iPhone Pro</td>
                      <td className={tdClass}>
                        Premium features, stronger camera, better display.
                      </td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>2019 - present</td>
                      <td className={tdClass}>iPhone Pro Max</td>
                      <td className={tdClass}>
                        Largest display, best battery, and highest-end camera
                        system.
                      </td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>2020 - 2021</td>
                      <td className={tdClass}>iPhone mini</td>
                      <td className={tdClass}>
                        Compact flagship design for one-hand use.
                      </td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>2016 - present</td>
                      <td className={tdClass}>iPhone SE</td>
                      <td className={tdClass}>
                        Familiar design, compact size, and affordable price.
                      </td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>2025 - present</td>
                      <td className={tdClass}>iPhone e</td>
                      <td className={tdClass}>
                        Core iPhone experience with balanced cost.
                      </td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>2026</td>
                      <td className={tdClass}>iPhone Air</td>
                      <td className={tdClass}>
                        Thin, light, and design-focused iPhone line.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 id="section-3-1" className={h3Class}>
                3.1. Standard iPhone
              </h3>
              <p className={pClass}>
                The standard iPhone is the balanced choice in Apple’s lineup. It
                is suitable for everyday users who need stable performance, good
                camera quality, strong battery life, and a familiar iOS
                experience.
              </p>
              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-11.jpg"
                alt="Standard iPhone"
              />

              <h3 id="section-3-2" className={h3Class}>
                3.2. iPhone Plus
              </h3>
              <p className={pClass}>
                iPhone Plus models have larger screens than standard versions.
                They are suitable for watching videos, playing games, reading
                content, or working on a bigger display. Because of the larger
                body, Plus models usually also have better battery life.
              </p>
              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-8.jpg"
                alt="iPhone Plus"
              />

              <h3 id="section-3-3" className={h3Class}>
                3.3. iPhone Pro
              </h3>
              <p className={pClass}>
                iPhone Pro is made for users who want a more premium experience.
                It usually has a better display, stronger camera system,
                higher-end materials, and more professional features than the
                standard model.
              </p>
              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-9.jpg"
                alt="iPhone Pro"
              />

              <h3 id="section-3-4" className={h3Class}>
                3.4. iPhone Pro Max
              </h3>
              <p className={pClass}>
                iPhone Pro Max is the largest and most advanced model in the Pro
                line. It is designed for users who want the biggest screen,
                longest battery life, strongest camera features, and the best
                overall iPhone experience.
              </p>
              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-12.jpg"
                alt="iPhone Pro Max"
              />

              <h3 id="section-3-5" className={h3Class}>
                3.5. iPhone mini
              </h3>
              <p className={pClass}>
                iPhone mini was created for users who prefer a compact and
                lightweight phone. Models such as iPhone 12 mini and iPhone 13
                mini are easy to hold and use with one hand, while still
                offering strong iPhone performance.
              </p>
              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-13.jpg"
                alt="iPhone mini"
              />

              <h3 id="section-3-6" className={h3Class}>
                3.6. iPhone SE
              </h3>
              <p className={pClass}>
                iPhone SE stands for Special Edition. It is a compact iPhone
                line with a familiar design, physical Home button in some
                generations, and stable performance at a more accessible price.
              </p>
              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-14.jpg"
                alt="iPhone SE"
              />

              <h3 id="section-3-7" className={h3Class}>
                3.7. iPhone e
              </h3>
              <p className={pClass}>
                iPhone e is a newer iPhone line that focuses on the core iPhone
                experience in a more accessible form. It is suitable for users
                who want modern iPhone features but do not need the most
                expensive Pro models.
              </p>
              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-15.jpg"
                alt="iPhone e"
              />

              <h3 id="section-3-8" className={h3Class}>
                3.8. iPhone Air
              </h3>
              <p className={pClass}>
                iPhone Air focuses on thinness, lightness, and premium design.
                It shows Apple’s direction of expanding the iPhone lineup not
                only by performance, but also by design style and comfort.
              </p>
              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-16.jpg"
                alt="iPhone Air"
              />
            </section>

            {/* SECTION 4 */}
            <section id="section-4" className="mb-[30px]">
              <h2 className={h2Class}>
                4. Types of iPhones on the current market
              </h2>

              <div className={tableWrapClass}>
                <table className={tableClass}>
                  <thead>
                    <tr>
                      <th className={thClass}>Type</th>
                      <th className={thClass}>Origin</th>
                      <th className={thClass}>Warranty</th>
                      <th className={thClass}>Stability</th>
                      <th className={thClass}>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={`${tdClass} font-bold`}>
                        Official genuine
                      </td>
                      <td className={tdClass}>
                        Officially distributed in Vietnam
                      </td>
                      <td className={tdClass}>Apple authorized warranty</td>
                      <td className={tdClass}>Excellent</td>
                      <td className={tdClass}>Highest</td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>International</td>
                      <td className={tdClass}>Imported from other markets</td>
                      <td className={tdClass}>Depends on seller and region</td>
                      <td className={tdClass}>High</td>
                      <td className={tdClass}>Medium</td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>Locked</td>
                      <td className={tdClass}>Locked to a foreign carrier</td>
                      <td className={tdClass}>Usually depends on seller</td>
                      <td className={tdClass}>Lower, may have issues</td>
                      <td className={tdClass}>Lowest</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 id="section-4-1" className={h3Class}>
                4.1. Official genuine products
              </h3>
              <p className={pClass}>
                Official genuine iPhones are properly distributed through
                official channels. They usually provide the clearest warranty,
                safest origin, and most reliable after-sales support.
              </p>

              <h3 id="section-4-2" className={h3Class}>
                4.2. International products
              </h3>
              <p className={pClass}>
                International iPhones are usually imported from other countries.
                They may work normally, but warranty conditions can be more
                complicated, especially if the buyer cannot provide valid
                purchase documents.
              </p>

              <h3 id="section-4-3" className={h3Class}>
                4.3. Locked iPhones
              </h3>
              <p className={pClass}>
                Locked iPhones are tied to a specific carrier. They may require
                SIM unlocking solutions and can have risks such as weak signal,
                network instability, or activation issues.
              </p>

              <h3 id="section-4-4" className={h3Class}>
                4.4. Used and brand-new iPhones
              </h3>
              <p className={pClass}>
                Used iPhones can save money, but buyers must check battery
                health, replaced parts, Face ID, display, cameras, water damage,
                warranty, and Activation Lock. Brand-new iPhones are usually
                safer for long-term use.
              </p>
            </section>

            {/* SECTION 5 */}
            <section id="section-5" className="mb-[30px]">
              <h2 className={h2Class}>
                5. iPhone iOS vs Android: which operating system should you
                choose?
              </h2>

              <div className={tableWrapClass}>
                <table className={tableClass}>
                  <thead>
                    <tr>
                      <th className={thClass}>Criteria</th>
                      <th className={thClass}>iPhone iOS</th>
                      <th className={thClass}>Android</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={`${tdClass} font-bold`}>
                        Overall experience
                      </td>
                      <td className={tdClass}>
                        Consistent, easy to use, and strongly optimized.
                      </td>
                      <td className={tdClass}>
                        More flexible because many brands and interfaces are
                        available.
                      </td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>Ecosystem</td>
                      <td className={tdClass}>
                        Works smoothly with Mac, iPad, Apple Watch, AirPods,
                        and iCloud.
                      </td>
                      <td className={tdClass}>
                        Wide ecosystem with many brands and device types.
                      </td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>Customization</td>
                      <td className={tdClass}>
                        More consistent but less deeply customizable.
                      </td>
                      <td className={tdClass}>
                        Highly customizable with more interface control.
                      </td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>Security</td>
                      <td className={tdClass}>
                        Strong privacy focus and long-term software updates.
                      </td>
                      <td className={tdClass}>
                        Depends on brand, model, and update policy.
                      </td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>Price range</td>
                      <td className={tdClass}>Mostly mid-range to premium.</td>
                      <td className={tdClass}>
                        Very wide, from budget to flagship.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className={pClass}>
                There is no perfect operating system for everyone. iPhone is
                suitable for users who want consistency, long-term stability, a
                connected ecosystem, and strong privacy. Android is suitable for
                users who want more choices, customization, and flexible
                pricing.
              </p>
            </section>

            {/* SECTION 6 */}
            <section id="section-6" className="mb-[30px]">
              <h2 className={h2Class}>
                6. How to choose the right iPhone for your needs and budget
              </h2>

              <p className={pClass}>
                Choosing an iPhone should not only depend on the newest model or
                highest price. You should think about your real needs, including
                daily use, camera, video recording, gaming, screen size, battery
                life, and budget.
              </p>

              <h3 id="section-6-1" className={h3Class}>
                6.1. For basic daily use
              </h3>
              <p className={pClass}>
                If your main needs are calling, messaging, web browsing,
                watching videos, social media, and casual photos, a standard
                iPhone or an older model can be a good choice. These models
                still provide a smooth iOS experience and stable performance.
              </p>
              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-6.jpg"
                alt="iPhone for basic daily use"
              />

              <h3 id="section-6-2" className={h3Class}>
                6.2. For photography and video recording
              </h3>
              <p className={pClass}>
                If you often take photos, record videos, or create content,
                iPhone Pro and Pro Max models are more suitable. They usually
                have stronger camera systems, better image processing, and more
                professional video features.
              </p>
              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-4.jpg"
                alt="iPhone photography and video"
              />

              <h3 id="section-6-3" className={h3Class}>
                6.3. For gaming and heavy tasks
              </h3>
              <p className={pClass}>
                Users who often play games, edit content, multitask, or need
                powerful performance for many years should choose iPhones with
                newer chips and stronger configurations. Pro and Pro Max models
                are usually more suitable for this group because they provide
                faster processing, better energy efficiency, and more stable
                performance.
              </p>

              <h3 id="section-6-4" className={h3Class}>
                6.4. For large screen and long battery life
              </h3>
              <p className={pClass}>
                If you often watch movies, read content, work on your phone, or
                want better battery life, Plus and Pro Max models are strong
                options. Larger screens provide a more comfortable viewing
                experience, while bigger batteries help the phone last longer
                during the day.
              </p>
              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1583516/iphone-8.jpg"
                alt="iPhone battery life"
              />

              <h3 id="section-6-5" className={h3Class}>
                6.5. For compact and easy-to-hold design
              </h3>
              <p className={pClass}>
                If you prefer a phone that is easy to hold, light, and
                comfortable for one-hand use, standard iPhone models, iPhone
                mini, or iPhone SE may be better choices. These models are
                suitable for users who do not need a very large screen but still
                want the iPhone experience.
              </p>

              <h3 id="section-6-6" className={h3Class}>
                6.6. Choosing by budget
              </h3>
              <p className={pClass}>
                Budget is very important when choosing an iPhone. If you want to
                save money, you can consider iPhone e, standard iPhone models,
                or older generations. If your budget is higher and you want more
                advanced camera, display, and performance features, Pro or Pro
                Max models will be more suitable.
              </p>
            </section>

            {/* SECTION 7 */}
            <section id="section-7" className="mb-[30px]">
              <h2 className={h2Class}>
                7. How to check an official iPhone before buying
              </h2>

              <p className={pClass}>
                Before buying an iPhone, the safest method is to compare the
                device information using Apple’s official tools and settings,
                instead of only trusting the appearance or the seller’s
                introduction.
              </p>

              <h3 className={h3Class}>
                Check the serial number and warranty status
              </h3>

              <p className={pClass}>
                You can go to Settings &gt; General &gt; About to find the
                serial number, then enter it on Apple’s warranty checking page.
                This helps confirm whether the device is recognized by Apple and
                whether it still has valid warranty coverage.
              </p>

              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-17.jpg"
                alt="Check iPhone IMEI and serial number"
              />

              <h3 className={h3Class}>Compare the iPhone model number</h3>
              <p className={pClass}>
                Apple allows users to check the Model Number in the About
                section. From this model code, you can compare the device with
                Apple’s official identification information to know the exact
                iPhone version, market, and product type.
              </p>

              <h3 className={h3Class}>Check parts and service history</h3>
              <p className={pClass}>
                If you buy a used iPhone, you should check the Parts and Service
                History section in Settings. This can show whether the device
                has had replaced parts, whether the parts are genuine, or
                whether any unknown components have been detected.
              </p>

              <h3 className={h3Class}>
                Check IMEI when you need to compare device information
              </h3>
              <p className={pClass}>
                Besides the serial number, IMEI can also be checked in Settings
                &gt; General &gt; About. IMEI is useful when comparing the phone
                with the box, invoice, or seller information to make sure the
                device matches the purchase documents.
              </p>

              <h3 className={h3Class}>
                Buy from official stores or sellers with clear policies
              </h3>
              <p className={pClass}>
                To reduce risk, users should prioritize Apple authorized
                retailers or stores with transparent warranty, return, and
                exchange policies. For used iPhones, always check the device
                directly before finalizing the purchase.
              </p>
            </section>

            {/* SECTION 8 */}
            <section id="section-8" className="mb-[30px]">
              <h2 className={h2Class}>
                8. Where should you buy a reliable iPhone at a good price?
              </h2>

              <p className={pClass}>
                MIT Zone is designed as a premium Apple retail shopping space
                where users can choose iPhones with clear origin, proper
                warranty support, and professional consultation. When buying an
                iPhone, customers should prioritize reliable stores that provide
                official warranty, transparent pricing, and after-sales support.
              </p>

              <p className={pClass}>
                Recommended buying policies include official product origin,
                flexible financial solutions, nationwide delivery, clear return
                policy, and support from trained staff.
              </p>

              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-17%20%281%29.jpg"
                alt="Reliable iPhone store"
              />

              <ul className="list-disc mt-[10px] mb-[18px] ml-[22px]">
                <li className={liClass}>
                  Buy from official or trusted retail channels.
                </li>
                <li className={liClass}>
                  Check warranty and return policy before payment.
                </li>
                <li className={liClass}>
                  Compare prices carefully, but avoid deals that are too cheap
                  to be reliable.
                </li>
                <li className={liClass}>
                  Ask for invoice, product origin, and warranty information.
                </li>
                <li className={liClass}>
                  Choose stores with clear support policies for setup, exchange,
                  and repair.
                </li>
              </ul>
            </section>

            {/* SECTION 9 */}
            <section id="section-9" className="mb-[30px]">
              <h2 className={h2Class}>9. Basic iPhone guide for beginners</h2>

              <h3 className={h3Class}>9.1. First setup steps</h3>

              <p className={pClass}>
                When using a new iPhone for the first time, users should follow
                the setup process carefully to make sure the device is secure,
                connected, and ready for daily use.
              </p>

              <ul className="list-disc mt-[10px] mb-[18px] ml-[22px]">
                <li className={liClass}>
                  <strong className="text-white font-extrabold">Step 1:</strong>{" "}
                  Insert the SIM card and hold the side button to turn on the
                  device.
                </li>
                <li className={liClass}>
                  <strong className="text-white font-extrabold">Step 2:</strong>{" "}
                  Follow the on-screen instructions to set language, region,
                  Wi-Fi, and Apple ID.
                </li>
                <li className={liClass}>
                  <strong className="text-white font-extrabold">Step 3:</strong>{" "}
                  Set up Face ID and a passcode to protect personal data.
                </li>
                <li className={liClass}>
                  <strong className="text-white font-extrabold">Step 4:</strong>{" "}
                  Use Quick Start or Move to iOS to transfer data from an old
                  phone.
                </li>
              </ul>

              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/tim-hieu-iphone-18.jpg"
                alt="iPhone setup guide"
              />

              <h3 className={h3Class}>
                9.2. Useful tips and common troubleshooting
              </h3>

              <ul className="list-disc mt-[10px] mb-[18px] ml-[22px]">
                <li className={liClass}>
                  <strong className="text-white font-extrabold">
                    Enable optimized battery charging:
                  </strong>{" "}
                  Go to Settings &gt; Battery &gt; Battery Health and Charging
                  to help reduce battery aging.
                </li>
                <li className={liClass}>
                  <strong className="text-white font-extrabold">
                    Hard reset when the phone freezes:
                  </strong>{" "}
                  Quickly press volume up, quickly press volume down, then hold
                  the side button until the Apple logo appears.
                </li>
                <li className={liClass}>
                  <strong className="text-white font-extrabold">
                    Fix App Store download issues:
                  </strong>{" "}
                  Sign out of your Apple ID, restart the device, and sign in
                  again.
                </li>
                <li className={liClass}>
                  <strong className="text-white font-extrabold">
                    Free up iCloud storage:
                  </strong>{" "}
                  Delete old backups, remove unnecessary synced photos, or
                  upgrade your storage plan if needed.
                </li>
              </ul>
            </section>

            {/* SECTION 10 */}
            <section id="section-10" className="mb-[30px]">
              <h2 className={h2Class}>
                10. Frequently asked questions about iPhone
              </h2>

              <h3 className={h3Class}>
                Which country is iPhone from, and how many types are there?
              </h3>

              <p className={pClass}>
                iPhone is a smartphone line developed by Apple, an American
                technology company. Apple manufactures iPhones for different
                markets, so each version may have a different region code.
              </p>

              <div className={tableWrapClass}>
                <table className={tableClass}>
                  <thead>
                    <tr>
                      <th className={thClass}>Region code</th>
                      <th className={thClass}>
                        Distribution country or region
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={`${tdClass} font-bold`}>ZP/A</td>
                      <td className={tdClass}>
                        Apple Vietnam / Southeast Asia region in newer official
                        distribution
                      </td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>LL/A</td>
                      <td className={tdClass}>United States</td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>ZA/A</td>
                      <td className={tdClass}>Hong Kong / Singapore</td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>CH/A</td>
                      <td className={tdClass}>China</td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>J/A</td>
                      <td className={tdClass}>Japan</td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>EU/A</td>
                      <td className={tdClass}>Europe</td>
                    </tr>
                    <tr>
                      <td className={`${tdClass} font-bold`}>KR/A</td>
                      <td className={tdClass}>South Korea</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className={pClass}>
                <strong className="text-white font-extrabold">Note:</strong>{" "}
                From newer iPhone generations, Apple may adjust region codes
                depending on distribution policy. Users should check product
                origin and warranty conditions directly with the seller or Apple
                support.
              </p>

              <h3 className={h3Class}>Is iPhone durable?</h3>
              <p className={pClass}>
                In general, iPhone has good durability, especially newer models
                with water resistance, dust resistance, stronger glass, and
                improved frames. However, real durability still depends on how
                the user handles the device. Water resistance does not mean the
                phone cannot be damaged by water.
              </p>

              <h3 className={h3Class}>Is iPhone good for gaming?</h3>
              <p className={pClass}>
                iPhone is good for gaming because Apple chips usually offer
                strong performance and stable graphics processing. Newer iPhones
                with A-series chips are suitable for popular games and heavier
                titles, especially Pro and Pro Max models.
              </p>

              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1583516/iphone-6.jpg"
                alt="iPhone gaming"
              />

              <h3 className={h3Class}>
                Which iPhone is suitable for students?
              </h3>

              <p className={pClass}>
                Students can choose standard iPhone models, iPhone e, iPhone SE,
                or older generations. These devices usually meet learning,
                communication, social media, entertainment, and basic
                photography needs at a more balanced cost.
              </p>

              <h3 className={h3Class}>
                Which iPhone is suitable for photography lovers?
              </h3>

              <p className={pClass}>
                If you prioritize photography and video recording, iPhone Pro
                and Pro Max models are more suitable because they include better
                camera hardware and advanced image processing features. However,
                newer standard models are still good enough for daily
                photography.
              </p>

              <h3 className={h3Class}>Which iPhone has good battery life?</h3>

              <p className={pClass}>
                If battery life is your priority, large-screen models such as
                Plus and Pro Max are usually better choices. Some newer
                accessible models may also offer strong battery life, depending
                on the generation.
              </p>

              <h3 className={h3Class}>Should I buy a used iPhone?</h3>

              <p className={pClass}>
                You can buy a used iPhone if you want to save money, but you
                should carefully check battery health, parts history, warranty
                status, screen, camera, Face ID, charging port, and Activation
                Lock before buying.
              </p>

              <h3 className={h3Class}>
                Should I buy a standard iPhone or a Pro model?
              </h3>

              <p className={pClass}>
                A standard iPhone is suitable for daily use such as
                communication, studying, entertainment, and basic photography. A
                Pro model is better for users who need stronger cameras, better
                display quality, higher performance, and more professional
                features.
              </p>

              <img
                className={imgClass}
                src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592140/iphone-thuong-vs-pro.jpg"
                alt="Standard iPhone versus Pro iPhone"
              />

              <h3 className={h3Class}>
                What is the difference between locked iPhone and international
                iPhone?
              </h3>

              <p className={pClass}>
                An international iPhone usually works with SIM cards from
                different carriers worldwide. A locked iPhone is tied to one
                specific carrier and may require a SIM unlock solution. Locked
                iPhones can face signal issues, activation problems, or
                limitations when restoring the device.
              </p>

              <h3 className={h3Class}>
                Can imported iPhones receive official warranty?
              </h3>

              <p className={pClass}>
                Imported iPhones may face warranty limitations depending on
                region, invoice, model code, and Apple’s policy. Authorized
                service centers may require valid purchase documents or may
                refuse warranty for devices with unclear origin.
              </p>

              <p className="italic text-[#f0f0f0] mt-[14px] text-base leading-[1.65] mb-3 max-[768px]:text-[15px]">
                Hopefully, this guide helps you understand iPhone more clearly
                and choose the right product for your needs. If you want a safe
                buying experience, prioritize official products, clear warranty,
                and trusted retailers.
              </p>
            </section>
          </article>

          {!expanded && (
            <div className="absolute left-0 right-0 bottom-0 h-[190px] pointer-events-none bg-[linear-gradient(to_bottom,rgba(62,62,63,0),rgba(62,62,63,0.78),#3e3e3f)]"></div>
          )}
        </div>

        {/* READ MORE BUTTON */}
        <div className="flex items-center justify-center mt-[22px]">
          <button
            onClick={handleReadMore}
            className="min-w-[150px] h-[38px] px-[18px] border-0 outline-none rounded-full bg-transparent text-[#1683f3] text-[15px] font-medium cursor-pointer flex items-center justify-center gap-2 transition duration-300 hover:text-[#4aa3ff] hover:underline"
            type="button"
          >
            <span>{expanded ? "Collapse" : "Read more"}</span>
            <i
              className={`fa-solid fa-chevron-down text-xs transition duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            ></i>
          </button>
        </div>
      </section>
    </main>
  );
};

export default IphoneArticle;