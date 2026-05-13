import React, { useState } from "react";

const IPadInformation = () => {
  const [tocOpen, setTocOpen] = useState(true);
  const [expanded, setExpanded] = useState(false);

  const handleReadMore = () => {
    if (expanded) {
      setExpanded(false);

      setTimeout(() => {
        const articleContent = document.getElementById("articleContent");

        if (articleContent) {
          window.scrollTo({
            top: articleContent.offsetTop - 40,
            behavior: "smooth",
          });
        }
      }, 0);
    } else {
      setExpanded(true);
    }
  };

  return (
    <main className="w-full min-h-screen bg-[#3e3e3f] py-[22px] pb-[70px] text-white font-['Helvetica_Neue',Helvetica,Arial,sans-serif] scroll-smooth max-[768px]:py-[18px] max-[768px]:pb-[50px]">
      <article className="max-w-[760px] mx-auto px-4 max-[768px]:max-w-full max-[768px]:px-[14px]">
        <p className="mb-4 text-[#f2f2f2] text-base leading-[1.65] font-normal max-[768px]:text-[15px] max-[768px]:leading-[1.6] [&_a]:text-[#1683f3] [&_a]:no-underline hover:[&_a]:underline">
          <a href="#">iPad</a> is Apple’s tablet line, well known for its large touch display,
          smooth iPadOS experience, Apple Pencil support, keyboard compatibility, strong performance,
          long battery life, and deep connection with the Apple ecosystem. This article explains what an iPad is,
          the main iPad product lines, the price range, key advantages, real-world usage experience,
          how to choose between iPad, iPad mini, iPad Air and iPad Pro, where to buy safely,
          how to check an iPad before purchase, and basic tips for new users.
        </p>

        <section className="w-full bg-[#eafcff] rounded mb-[26px] overflow-hidden text-[#333]">
          <div className="min-h-12 px-4 pt-[14px] pb-2 flex items-center justify-between max-[768px]:px-[14px] max-[768px]:pt-3">
            <h3 className="text-[#333] text-base font-bold leading-5">Main content</h3>

            <button
              type="button"
              onClick={() => setTocOpen(!tocOpen)}
              className="w-8 h-8 border-0 bg-transparent text-[#333] cursor-pointer flex items-center justify-center"
            >
              <i
                className={`fa-solid ${tocOpen ? "fa-chevron-down" : "fa-chevron-up"} text-sm transition-transform duration-300`}
              ></i>
            </button>
          </div>

          <div
            id="tocBody"
            className={`${tocOpen ? "block" : "hidden"} px-4 pb-[18px] max-[768px]:px-[14px] max-[768px]:pb-4 [&_a]:text-[#1683f3] [&_a]:no-underline hover:[&_a]:underline [&>a]:inline-block [&>a]:text-base [&>a]:leading-[1.45] [&>a]:font-normal [&>a]:mb-2 max-[768px]:[&>a]:text-[15px] [&_li_a]:text-[15.5px] [&_li_a]:leading-[1.45] max-[768px]:[&_li_a]:text-[14.5px] max-[480px]:[&_li_a]:text-sm max-[480px]:[&_ul]:ml-[22px]`}
          >
            <a href="#section-1">1. What is an iPad? Is it a tablet?</a>
            <a href="#section-2">2. Complete list of iPad lines from basic to professional</a>
            <ul className="ml-[30px] mt-1 mb-2 list-disc space-y-[3px]">
              <li className="text-[#1683f3]"><a href="#section-2-1">iPad standard</a></li>
              <li className="text-[#1683f3]"><a href="#section-2-2">iPad mini</a></li>
              <li className="text-[#1683f3]"><a href="#section-2-3">iPad Air</a></li>
              <li className="text-[#1683f3]"><a href="#section-2-4">iPad Pro</a></li>
            </ul>
            <a href="#section-3">3. How much does an iPad cost?</a>
            <a href="#section-4">4. Outstanding features of iPad</a>
            <ul className="ml-[30px] mt-1 mb-2 list-disc space-y-[3px]">
              <li className="text-[#1683f3]"><a href="#section-4-1">Portable tablet design</a></li>
              <li className="text-[#1683f3]"><a href="#section-4-2">Smooth performance with Apple chips</a></li>
              <li className="text-[#1683f3]"><a href="#section-4-3">Large display for learning and creativity</a></li>
              <li className="text-[#1683f3]"><a href="#section-4-4">Apple Pencil support</a></li>
              <li className="text-[#1683f3]"><a href="#section-4-5">Keyboard and trackpad compatibility</a></li>
              <li className="text-[#1683f3]"><a href="#section-4-6">Long battery life for mobile use</a></li>
              <li className="text-[#1683f3]"><a href="#section-4-7">Strong ecosystem with iPhone and Mac</a></li>
              <li className="text-[#1683f3]"><a href="#section-4-8">Good camera and video call experience</a></li>
              <li className="text-[#1683f3]"><a href="#section-4-9">High security and privacy</a></li>
              <li className="text-[#1683f3]"><a href="#section-4-10">iPadOS multitasking and productivity</a></li>
              <li className="text-[#1683f3]"><a href="#section-4-11">Suitable for many user groups</a></li>
              <li className="text-[#1683f3]"><a href="#section-4-12">Many sizes and configurations</a></li>
            </ul>
            <a href="#section-5">5. How is iPad different from Android tablets and laptops?</a>
            <a href="#section-6">6. Real iPad review: should you buy one?</a>
            <ul className="ml-[30px] mt-1 mb-2 list-disc space-y-[3px]">
              <li className="text-[#1683f3]"><a href="#section-6-1">Performance and real usage experience</a></li>
              <li className="text-[#1683f3]"><a href="#section-6-2">Battery life in daily use</a></li>
              <li className="text-[#1683f3]"><a href="#section-6-3">Design and real-world build quality</a></li>
              <li className="text-[#1683f3]"><a href="#section-6-4">Display and viewing experience</a></li>
              <li className="text-[#1683f3]"><a href="#section-6-5">Points to consider before buying</a></li>
            </ul>
            <a href="#section-7">7. Should you buy an iPad?</a>
            <a href="#section-8">8. iPad Air vs iPad Pro - Which one should you buy?</a>
            <ul className="ml-[30px] mt-1 mb-2 list-disc space-y-[3px]">
              <li className="text-[#1683f3]"><a href="#section-8-1">iPad Air: balanced for most users</a></li>
              <li className="text-[#1683f3]"><a href="#section-8-2">iPad Pro: stronger for professional work</a></li>
            </ul>
            <a href="#section-9">9. Where to buy a reliable iPad at a good price?</a>
            <a href="#section-10">10. How to check an iPad before buying</a>
            <ul className="ml-[30px] mt-1 mb-2 list-disc space-y-[3px]">
              <li className="text-[#1683f3]"><a href="#section-10-1">Check box seal, accessories, and physical condition</a></li>
              <li className="text-[#1683f3]"><a href="#section-10-2">Check model, storage, color, and connectivity</a></li>
              <li className="text-[#1683f3]"><a href="#section-10-3">Check serial number and warranty status</a></li>
              <li className="text-[#1683f3]"><a href="#section-10-4">Check first activation and device condition</a></li>
              <li className="text-[#1683f3]"><a href="#section-10-5">Choose stores with clear invoices and policies</a></li>
            </ul>
            <a href="#section-11">11. Basic iPad guide for beginners</a>
            <ul className="ml-[30px] mt-1 mb-2 list-disc space-y-[3px]">
              <li className="text-[#1683f3]"><a href="#section-11-1">Get familiar with the iPadOS interface</a></li>
              <li className="text-[#1683f3]"><a href="#section-11-2">Use Files to manage documents</a></li>
              <li className="text-[#1683f3]"><a href="#section-11-3">Use Apple Pencil for notes and drawing</a></li>
              <li className="text-[#1683f3]"><a href="#section-11-4">Use Control Center for quick actions</a></li>
              <li className="text-[#1683f3]"><a href="#section-11-5">Remember basic gestures and shortcuts</a></li>
              <li className="text-[#1683f3]"><a href="#section-11-6">Set up Touch ID or Face ID and initial security</a></li>
            </ul>
            <a href="#section-12">12. Frequently asked questions</a>
            <ul className="ml-[30px] mt-1 mb-2 list-disc space-y-[3px]">
              <li className="text-[#1683f3]"><a href="#section-12-1">Can iPad replace a laptop?</a></li>
              <li className="text-[#1683f3]"><a href="#section-12-2">Should students buy iPad?</a></li>
              <li className="text-[#1683f3]"><a href="#section-12-3">Is iPad easy for beginners?</a></li>
              <li className="text-[#1683f3]"><a href="#section-12-4">Can iPad use Microsoft Office?</a></li>
              <li className="text-[#1683f3]"><a href="#section-12-5">Does iPad support Vietnamese?</a></li>
              <li className="text-[#1683f3]"><a href="#section-12-6">Which iPad is suitable for students?</a></li>
              <li className="text-[#1683f3]"><a href="#section-12-7">Can iPad play games?</a></li>
              <li className="text-[#1683f3]"><a href="#section-12-8">Is iPad good for drawing?</a></li>
              <li className="text-[#1683f3]"><a href="#section-12-9">Is iPad the same as iPad Pro?</a></li>
              <li className="text-[#1683f3]"><a href="#section-12-10">Should you buy a used iPad?</a></li>
            </ul>
          </div>
        </section>

        <div
          id="articleContent"
          className={`relative overflow-hidden transition-[max-height] duration-[450ms] ease-in-out mt-[14px] ${
            expanded
              ? "max-h-none"
              : "max-h-[1650px] max-[768px]:max-h-[1350px] max-[480px]:max-h-[1150px]"
          }
          [&_section]:mb-[30px]
          [&_h1]:text-white [&_h1]:text-2xl [&_h1]:font-extrabold [&_h1]:leading-[1.3] [&_h1]:mb-3 max-[768px]:[&_h1]:text-[21px] max-[480px]:[&_h1]:text-xl
          [&_h2]:text-white [&_h2]:text-[19px] [&_h2]:font-extrabold [&_h2]:leading-[1.35] [&_h2]:mt-[18px] [&_h2]:mb-[10px] max-[768px]:[&_h2]:text-[17px] max-[480px]:[&_h2]:text-base
          [&_p]:text-[#f1f1f1] [&_p]:text-base [&_p]:leading-[1.65] [&_p]:font-normal [&_p]:mb-3 max-[768px]:[&_p]:text-[15px]
          [&_a]:text-[#1683f3] [&_a]:no-underline hover:[&_a]:underline
          [&_strong]:text-white [&_strong]:font-extrabold
          [&_table]:w-full [&_table]:border-collapse [&_table]:text-white [&_table]:text-sm [&_table]:leading-[1.45] max-[768px]:[&_table]:min-w-[680px] max-[768px]:[&_table]:text-[13px]
          [&_th]:border [&_th]:border-white/75 [&_th]:px-[10px] [&_th]:py-2 [&_th]:text-left [&_th]:align-top [&_th]:bg-[#ffff00] [&_th]:text-white [&_th]:font-extrabold
          [&_td]:border [&_td]:border-white/75 [&_td]:px-[10px] [&_td]:py-2 [&_td]:text-left [&_td]:align-top [&_td]:bg-transparent [&_td]:text-white
          [&_td:first-child]:font-bold
          [&_ul:not(.normal-list)]:list-disc [&_ul:not(.normal-list)]:ml-[22px] [&_ul:not(.normal-list)]:my-[10px] [&_ul:not(.normal-list)]:space-y-[6px]
          [&_li]:text-[#f1f1f1] [&_li]:text-base [&_li]:leading-[1.65] max-[768px]:[&_li]:text-[15px]
          `}
        >
          <section id="section-1">
            <h1>1. What is an iPad? Is it a tablet?</h1>
            <p>
              iPad is Apple’s tablet line. It is designed to be portable, touch-friendly,
              powerful, and flexible for learning, work, entertainment, note-taking, drawing,
              reading, video calls, and light creative tasks. An iPad is still a tablet,
              but it belongs to Apple’s own tablet ecosystem, where hardware, iPadOS,
              accessories, apps, security features, and Apple services are designed to work closely together.
            </p>
            <p>
              The first iPad was introduced in 2010 as a new product category between the iPhone
              and the Mac. Since then, Apple has expanded the iPad lineup into several product lines,
              including the standard iPad, iPad mini, iPad Air, and iPad Pro. Each line serves a different
              type of user, from basic entertainment to professional drawing and productivity.
            </p>
            <p>
              By 2026, iPad continues to be one of the most popular tablet lines because it combines
              a large display, strong chips, smooth iPadOS experience, Apple Pencil support,
              keyboard support, long battery life, and strong connection with iPhone, Mac,
              AirPods, iCloud, and other Apple services.
            </p>
            <figure className="my-[14px]">
              <img alt="iPad tablet line" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">iPad is Apple’s tablet line for learning, work, entertainment, and creativity.</figcaption>
            </figure>
          </section>

          <section id="section-2">
            <h1>2. Complete list of iPad lines from basic to professional</h1>
            <p>
              At present, the iPad family can be divided into four main product lines:
              iPad standard, iPad mini, iPad Air, and iPad Pro. Each line has its own position
              and is designed for different groups of users, from simple daily use to professional creative work.
            </p>
            <div className="w-full overflow-x-auto my-[14px] rounded-[4px]">
              <table>
                <thead>
                  <tr>
                    <th>Year / Group</th>
                    <th>Product line</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td rowSpan="4">Current iPad family</td><td><a href="#">iPad standard</a></td></tr>
                  <tr><td><a href="#">iPad mini</a></td></tr>
                  <tr><td><a href="#">iPad Air 11 inch</a>, <a href="#">iPad Air 13 inch</a></td></tr>
                  <tr><td><a href="#">iPad Pro 11 inch</a>, <a href="#">iPad Pro 13 inch</a></td></tr>
                  <tr><td>Entry segment</td><td>Standard iPad models for study, entertainment, and family use</td></tr>
                  <tr><td>Compact segment</td><td>iPad mini models for reading, mobility, and one-hand use</td></tr>
                  <tr><td>Balanced segment</td><td>iPad Air models for students, office users, and creative beginners</td></tr>
                  <tr><td>Professional segment</td><td>iPad Pro models for artists, designers, editors, and advanced users</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="section-2-1">2.1. iPad standard</h2>
            <p>
              The standard iPad is positioned as the most accessible iPad line. It is suitable for users
              who want a reliable tablet for studying, reading, watching videos, browsing the web,
              using social media, joining online classes, and basic productivity. This line is a good choice
              for students, families, children, and users buying their first iPad.
            </p>
            <figure className="my-[14px]">
              <img alt="Standard iPad" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad-2.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">Standard iPad is suitable for basic study, entertainment, and family use.</figcaption>
            </figure>

            <h2 id="section-2-2">2.2. iPad mini</h2>
            <p>
              iPad mini is the compact iPad line. Its biggest strength is portability. The small size makes it easy
              to hold in one hand, carry in a small bag, read ebooks, take quick notes, watch videos,
              or use as a travel tablet. It is suitable for users who want an iPad that is more portable
              than larger models but still stronger and more comfortable than a phone for reading and note-taking.
            </p>
            <figure className="my-[14px]">
              <img alt="iPad mini" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad-3.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">iPad mini is compact, lightweight, and easy to carry.</figcaption>
            </figure>

            <h2 id="section-2-3">2.3. iPad Air</h2>
            <p>
              iPad Air is the balanced line in the iPad family. It offers strong performance, a thin and light body,
              Apple Pencil support, keyboard compatibility, and a large display. iPad Air is suitable for students,
              office workers, content creators, and users who want a more capable iPad without moving to the Pro price range.
            </p>
            <p>
              Current iPad Air models usually come in 11-inch and 13-inch sizes. The 11-inch version is easier to carry,
              while the 13-inch version gives more space for multitasking, reading documents, watching videos,
              and using keyboard accessories.
            </p>
            <figure className="my-[14px]">
              <img alt="iPad Air" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/ipad-air-m4.png" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">iPad Air balances performance, portability, and price.</figcaption>
            </figure>

            <h2 id="section-2-4">2.4. iPad Pro</h2>
            <p>
              iPad Pro is Apple’s highest-end iPad line. It focuses on performance, display quality,
              professional accessories, and advanced creative workflows. It is suitable for designers,
              illustrators, photographers, video editors, architects, business users, and people who want
              the most powerful iPad experience.
            </p>
            <p>
              iPad Pro usually offers the best display technology, stronger chips, better speakers,
              advanced Apple Pencil support, and premium keyboard compatibility. It is the right choice
              if you want an iPad that can replace many laptop-like tasks while still keeping the flexibility of a tablet.
            </p>
            <figure className="my-[14px]">
              <img alt="iPad Pro" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad-4.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">iPad Pro is designed for professional users and demanding creative tasks.</figcaption>
            </figure>
          </section>

          <section id="section-3">
            <h1>3. How much does an iPad cost?</h1>
            <p className="my-3 rounded-md border-l-4 border-[#1683f3] bg-white/5 px-4 py-3 text-[#f1f1f1] italic">
              Note: The prices below are reference prices only and may change depending on storage,
              connectivity, promotions, color, and sales period.
            </p>
            <p>
              iPad pricing is wide because it depends on product line, screen size, chip version,
              storage capacity, Wi-Fi or cellular option, and included accessories. Standard iPad models
              are usually the most affordable. iPad mini costs more because of its compact premium design.
              iPad Air belongs to the mid-to-high range, while iPad Pro is the highest segment.
            </p>
            <p>
              If you only need an iPad for watching videos, learning online, reading, and basic use,
              the standard iPad is usually enough. If you need stronger performance, better Apple Pencil support,
              and more space for multitasking, iPad Air is a more balanced choice. If you use iPad for professional
              drawing, editing, and design, iPad Pro is more suitable.
            </p>
            <h2>iPad price list at MIT Zone</h2>
            <div className="w-full overflow-x-auto my-[14px] rounded-[4px]">
              <table>
                <thead>
                  <tr><th>Product name</th><th>Reference price</th></tr>
                </thead>
                <tbody>
                  <tr><td><a href="#">iPad 10th generation Wi-Fi 64GB</a></td><td>9,990,000</td></tr>
                  <tr><td><a href="#">iPad 10th generation Wi-Fi 256GB</a></td><td>13,990,000</td></tr>
                  <tr><td><a href="#">iPad mini Wi-Fi 128GB</a></td><td>13,990,000</td></tr>
                  <tr><td><a href="#">iPad mini Wi-Fi 256GB</a></td><td>16,990,000</td></tr>
                  <tr><td><a href="#">iPad Air 11 inch Wi-Fi 128GB</a></td><td>16,990,000</td></tr>
                  <tr><td><a href="#">iPad Air 11 inch Wi-Fi 256GB</a></td><td>19,990,000</td></tr>
                  <tr><td><a href="#">iPad Air 13 inch Wi-Fi 128GB</a></td><td>21,990,000</td></tr>
                  <tr><td><a href="#">iPad Air 13 inch Wi-Fi 256GB</a></td><td>24,990,000</td></tr>
                  <tr><td><a href="#">iPad Pro 11 inch Wi-Fi 256GB</a></td><td>28,990,000</td></tr>
                  <tr><td><a href="#">iPad Pro 11 inch Wi-Fi 512GB</a></td><td>34,990,000</td></tr>
                  <tr><td><a href="#">iPad Pro 13 inch Wi-Fi 256GB</a></td><td>37,990,000</td></tr>
                  <tr><td><a href="#">iPad Pro 13 inch Wi-Fi 512GB</a></td><td>43,990,000</td></tr>
                  <tr><td><a href="#">Apple Pencil USB-C</a></td><td>2,190,000</td></tr>
                  <tr><td><a href="#">Apple Pencil Pro</a></td><td>3,490,000</td></tr>
                  <tr><td><a href="#">Magic Keyboard for iPad</a></td><td>7,990,000</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="section-4">
            <h1>4. Outstanding features of iPad</h1>
            <h2 id="section-4-1">Portable tablet design</h2>
            <p>
              iPad has a thin and light design that makes it easy to carry to school, work, cafés,
              libraries, meetings, or travel. Compared with a laptop, an iPad is easier to hold,
              easier to move around, and more comfortable for reading, watching videos, and taking quick notes.
            </p>
            <p>
              The tablet form also makes the iPad more natural for touch-based tasks. Users can write directly
              on the screen, draw with Apple Pencil, rotate the device, or use it on a desk with a keyboard case.
            </p>
            <figure className="my-[14px]">
              <img alt="Portable iPad design" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad-5.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">iPad is thin, portable, and easy to use in many places.</figcaption>
            </figure>

            <h2 id="section-4-2">Smooth performance with Apple chips</h2>
            <p>
              Modern iPads use strong Apple chips that are optimized for iPadOS. This helps the device open apps quickly,
              switch between tasks smoothly, and handle common tasks such as browsing, note-taking, office work,
              photo editing, and video calls with good stability.
            </p>
            <p>
              Higher-end models such as iPad Air and iPad Pro can handle more demanding tasks, including drawing,
              photo editing, video editing, multitasking, and large documents. iPad Pro is especially strong for users
              who need high performance in a tablet form.
            </p>
            <figure className="my-[14px]">
              <img alt="iPad performance" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad-6.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">Apple chips help iPad run smoothly for study, work, and creative tasks.</figcaption>
            </figure>

            <h2 id="section-4-3">Large display for learning and creativity</h2>
            <p>
              The iPad display gives users more space than a smartphone for reading, writing, drawing,
              watching lessons, viewing documents, editing photos, and using multiple app windows. This makes
              iPad especially useful for online learning, digital notebooks, and visual content.
            </p>
            <p>
              On higher-end models, display quality is even better with sharper detail, higher brightness,
              more accurate colors, and smoother visual response. iPad Pro models are especially suitable
              for artists and creative professionals who care about display quality.
            </p>

            <h2 id="section-4-4">Apple Pencil support</h2>
            <p>
              Apple Pencil support is one of the strongest reasons to buy an iPad. With Apple Pencil,
              users can write notes, solve exercises, sketch ideas, draw illustrations, mark documents,
              sign PDFs, and work directly on the screen.
            </p>
            <p>
              For students, Apple Pencil can turn iPad into a digital notebook. For artists and designers,
              it can become a portable drawing tablet. For office users, it is useful for reviewing files,
              writing quick ideas, or annotating slides and PDFs.
            </p>
            <figure className="my-[14px]">
              <img alt="Apple Pencil with iPad" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/ipad-air-m4-4-8.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">Apple Pencil makes iPad useful for notes, drawing, and document annotation.</figcaption>
            </figure>

            <h2 id="section-4-5">Keyboard and trackpad compatibility</h2>
            <p>
              iPad can work with keyboard cases and trackpads, making it closer to a laptop-like device.
              Users can type documents, reply to emails, edit spreadsheets, prepare presentations,
              and work with multiple apps more comfortably.
            </p>
            <p>
              Although iPad may not fully replace a laptop for every workflow, keyboard and trackpad support
              make it much more flexible for users who need both touch and typing.
            </p>
            <figure className="my-[14px]">
              <img alt="iPad keyboard" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad-7.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">Keyboard accessories help iPad become more productive.</figcaption>
            </figure>

            <h2 id="section-4-6">Long battery life for mobile use</h2>
            <p>
              iPad is designed for mobile use, so battery life is an important strength. In daily use,
              many iPad models can support a full day of light to moderate tasks such as reading,
              watching videos, joining online classes, writing notes, browsing the web, and using productivity apps.
            </p>
            <p>
              This makes iPad suitable for students and users who move between different places during the day.
              Instead of constantly looking for a charger, users can carry an iPad and use it comfortably for many hours.
            </p>

            <h2 id="section-4-7">Strong ecosystem with iPhone and Mac</h2>
            <p>
              iPad works smoothly with other Apple devices such as iPhone, Mac, AirPods, and Apple Watch.
              Users can sync notes, photos, files, messages, browser tabs, passwords, and documents through iCloud.
            </p>
            <p>
              Features such as AirDrop, Handoff, Universal Clipboard, Sidecar, and iCloud Drive make the iPad
              more convenient for people who already use Apple products. For example, users can start reading
              on iPhone, continue on iPad, and then finish work on Mac.
            </p>
            <figure className="my-[14px]">
              <img alt="iPad Apple ecosystem" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad-8.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">iPad works smoothly with iPhone, Mac, AirPods, and iCloud.</figcaption>
            </figure>

            <h2 id="section-4-8">Good camera and video call experience</h2>
            <p>
              iPad has cameras that are useful for video calls, online learning, scanning documents,
              taking quick photos, and joining meetings. The larger screen makes online classes and video meetings
              more comfortable than using a phone.
            </p>
            <p>
              Some iPad models include features that help keep the user centered during video calls,
              making the experience more natural when moving slightly in front of the device.
            </p>

            <h2 id="section-4-9">High security and privacy</h2>
            <p>
              iPad supports security features such as Touch ID or Face ID depending on model.
              These features allow users to unlock the device quickly, protect private data,
              authenticate purchases, and keep documents more secure.
            </p>
            <p>
              iPadOS also includes privacy controls for apps, location, camera, microphone,
              photos, and tracking. This helps users manage what each app can access.
            </p>

            <h2 id="section-4-10">iPadOS multitasking and productivity</h2>
            <p>
              iPadOS supports multitasking features such as Split View, Slide Over, Stage Manager on supported models,
              drag-and-drop, floating windows, and Files app integration. These features make iPad more useful
              for productivity than a basic tablet.
            </p>
            <p>
              Users can take notes while watching a lecture, read a PDF while writing a summary,
              open a browser next to a document, or manage files directly from cloud storage.
            </p>
            <figure className="my-[14px]">
              <img alt="iPadOS multitasking" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad-9.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">iPadOS helps iPad become more useful for multitasking and productivity.</figcaption>
            </figure>

            <h2 id="section-4-11">Suitable for many user groups</h2>
            <p>
              iPad can serve many user groups. Students can use it for notes, textbooks, learning apps,
              and online classes. Office users can use it for emails, meetings, documents, and presentations.
              Artists can draw with Apple Pencil. Families can use it for entertainment and learning.
            </p>
            <p>
              This flexibility makes iPad different from many devices that are designed for only one main purpose.
              A single iPad can be used for study, work, entertainment, reading, drawing, and communication.
            </p>

            <h2 id="section-4-12">Many sizes and configurations</h2>
            <p>
              iPad is available in different screen sizes, storage capacities, colors, and connectivity options.
              Users can choose Wi-Fi models if they mainly use the device at home, school, or office.
              Cellular models are better for users who need mobile Internet without depending on Wi-Fi.
            </p>
            <p>
              Storage is also important. Basic users may choose lower storage for reading and streaming,
              while students, designers, and video editors should consider higher storage for files,
              apps, videos, and creative projects.
            </p>
          </section>

          <section id="section-5">
            <h1>5. How is iPad different from Android tablets and laptops?</h1>
            <p>
              iPad is different from Android tablets and laptops in operating system, ecosystem,
              accessory support, software experience, performance optimization, app quality,
              productivity style, and price range. The table below gives a quick comparison.
            </p>
            <h2>iPad vs Android tablet vs laptop comparison</h2>
            <div className="w-full overflow-x-auto my-[14px] rounded-[4px]">
              <table>
                <thead>
                  <tr><th>Criteria</th><th>iPad</th><th>Android tablet</th><th>Laptop</th></tr>
                </thead>
                <tbody>
                  <tr><td>Operating system</td><td>iPadOS, optimized for Apple hardware and touch experience.</td><td>Android, flexible and available across many brands.</td><td>Windows or macOS, designed for desktop-level tasks.</td></tr>
                  <tr><td>Performance</td><td>Strong and stable, especially on iPad Air and iPad Pro.</td><td>Depends heavily on model and chipset.</td><td>Usually stronger for full desktop workflows.</td></tr>
                  <tr><td>Portability</td><td>Very portable, light, easy to hold, suitable for mobile use.</td><td>Usually portable, but quality varies by brand.</td><td>Less direct for touch use, usually heavier.</td></tr>
                  <tr><td>Accessories</td><td>Apple Pencil, Magic Keyboard, Smart Folio, many app-optimized accessories.</td><td>Stylus and keyboard support vary by model.</td><td>Keyboard and trackpad built in, external accessories supported.</td></tr>
                  <tr><td>Creative tasks</td><td>Excellent for drawing, notes, media viewing, and portable editing.</td><td>Good on higher-end models, but app ecosystem varies.</td><td>Better for advanced professional software and file management.</td></tr>
                  <tr><td>Gaming</td><td>Good mobile gaming performance and many iPadOS games.</td><td>Game support depends on hardware and Android ecosystem.</td><td>Best for PC gaming, especially gaming laptops.</td></tr>
                  <tr><td>Ecosystem</td><td>Works smoothly with iPhone, Mac, AirPods, and iCloud.</td><td>Works well with Google services and Android phones.</td><td>Depends on operating system and devices used.</td></tr>
                  <tr><td>Price</td><td>From mid-range to premium, especially with accessories.</td><td>Very wide price range from budget to premium.</td><td>Very wide price range, from budget laptops to workstations.</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              In summary, iPad is suitable for users who need a highly portable tablet, smooth touch experience,
              strong app quality, Apple Pencil support, and Apple ecosystem connection. Android tablets are more flexible
              in price and brand choice, while laptops are better for full desktop workflows, heavy file management,
              specialized software, and traditional multitasking.
            </p>
          </section>

          <section id="section-6">
            <h1>6. Real iPad review: should you buy one?</h1>
            <h2 id="section-6-1">Performance and real usage experience</h2>
            <p>
              In daily use, iPad feels fast, smooth, and simple. Apps open quickly, touch response is immediate,
              and common tasks such as reading, watching videos, taking notes, browsing the web, and joining meetings
              are comfortable. On iPad Air and iPad Pro, performance is strong enough for more serious tasks such as
              photo editing, drawing, and multitasking.
            </p>
            <p>
              The experience is especially good when users combine iPad with Apple Pencil or a keyboard case.
              With these accessories, iPad becomes more flexible and can change between tablet mode, notebook mode,
              drawing mode, and typing mode.
            </p>
            <h2 id="section-6-2">Battery life in daily use</h2>
            <p>
              iPad usually offers strong battery life for daily tasks. Many users can use it for a full school day
              or work session with mixed activities such as note-taking, reading PDFs, watching lessons,
              web browsing, and messaging.
            </p>
            <p>
              Battery life still depends on brightness, apps, video calls, games, cellular usage, and external accessories.
              Heavy gaming, long video calls, and high-brightness outdoor use will drain the battery faster.
            </p>
            <h2 id="section-6-3">Design and real-world build quality</h2>
            <p>
              iPad feels premium because of its slim body, solid finish, clean design, and good display quality.
              It is easy to carry and comfortable to use in many positions, such as holding it by hand,
              placing it on a desk, or attaching it to a keyboard case.
            </p>
            <p>
              In real use, the iPad is convenient because it turns on quickly, wakes instantly, and is ready for short tasks.
              This makes it more natural than a laptop for quick reading, short notes, entertainment, and casual work.
            </p>
            <h2 id="section-6-4">Display and viewing experience</h2>
            <p>
              iPad displays are comfortable for reading, watching videos, online classes, drawing, and browsing.
              The larger screen helps users see more content than a phone while still keeping the device portable.
            </p>
            <p>
              iPad Pro models offer the best display experience, especially for people who care about brightness,
              contrast, color accuracy, and smooth motion. For most users, iPad Air already provides a strong display experience.
            </p>
            <h2 id="section-6-5">Points to consider before buying</h2>
            <p>
              Although iPad is very flexible, it may not replace a laptop for every user. Some desktop software,
              advanced file management, coding workflows, external monitor workflows, and specialized tools are still easier
              on a laptop.
            </p>
            <p>
              Accessories can also increase the total price. If you need Apple Pencil, keyboard, case, and higher storage,
              the final cost may become much higher than the starting price of the iPad itself.
            </p>
            <p className="my-4 text-center text-[#ffb000] font-extrabold text-base">CLICK TO WATCH THE REVIEW VIDEO BELOW 👇👇👇</p>
            <a href="https://www.youtube.com/watch?v=5k3Wq3q1J8E" target="_blank" rel="noreferrer">
              <figure className="my-[14px]">
                <img alt="iPad review video" className="w-full block object-cover my-[14px] rounded-[2px]" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad-10.jpg" />
                <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">iPad review video.</figcaption>
              </figure>
            </a>
          </section>

          <section id="section-7">
            <h1>7. Should you buy an iPad?</h1>
            <p>
              You should buy an iPad if you need a portable device for learning, reading, entertainment,
              note-taking, drawing, online meetings, and light productivity. It is especially useful if you want
              a larger screen than a phone but do not always need a laptop.
            </p>
            <p>
              For students, iPad is strong because it supports digital notes, PDF annotation, online classes,
              textbooks, learning apps, and presentation preparation. For creative users, iPad becomes more powerful
              when paired with Apple Pencil. For office users, it is useful for meetings, emails, documents,
              and mobile work.
            </p>
            <p>
              However, if your main work requires advanced desktop software, complex programming,
              professional file workflows, or heavy multitasking with many windows, a laptop may still be necessary.
              In that case, iPad works best as a second device rather than a full replacement.
            </p>
            <figure className="my-[14px]">
              <img alt="iPad daily use" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad-11.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">iPad is suitable for users who need a portable and flexible device.</figcaption>
            </figure>
          </section>

          <section id="section-8">
            <h1>8. iPad Air vs iPad Pro - Which one should you buy?</h1>
            <div className="w-full overflow-x-auto my-[14px] rounded-[4px]">
              <table>
                <thead>
                  <tr><th>Criteria</th><th>iPad Air</th><th>iPad Pro</th></tr>
                </thead>
                <tbody>
                  <tr><td>Position</td><td>Balanced model for study, work, and creativity.</td><td>Highest-end model for professional and demanding users.</td></tr>
                  <tr><td>Design</td><td>Thin, light, easy to carry, suitable for most users.</td><td>Premium design, usually thinner and more advanced depending on generation.</td></tr>
                  <tr><td>Display</td><td>High-quality Liquid Retina display.</td><td>Better display technology, higher brightness, better contrast, smoother experience on supported models.</td></tr>
                  <tr><td>Performance</td><td>Strong enough for most study, office, and creative tasks.</td><td>Stronger for video editing, drawing, design, multitasking, and professional work.</td></tr>
                  <tr><td>Apple Pencil</td><td>Supports Apple Pencil depending on generation.</td><td>Supports advanced Apple Pencil features depending on model.</td></tr>
                  <tr><td>Keyboard support</td><td>Good keyboard support for typing and productivity.</td><td>Best keyboard and trackpad experience in the iPad line.</td></tr>
                  <tr><td>Price</td><td>More affordable and better value for most users.</td><td>More expensive, suitable when you need top performance and display quality.</td></tr>
                </tbody>
              </table>
            </div>
            <h2 id="section-8-1">iPad Air: balanced for most users</h2>
            <p>
              iPad Air is suitable for users who need a powerful tablet for studying, office work,
              note-taking, drawing, entertainment, and multitasking without paying for the highest-end iPad Pro.
              It is a strong choice for students, teachers, office users, and creative beginners.
            </p>
            <h2 id="section-8-2">iPad Pro: stronger for professional work</h2>
            <p>
              iPad Pro is suitable for users who need the best iPad performance, best display, and strongest accessory experience.
              It is more appropriate for professional drawing, video editing, design, large files, and users who want
              the most advanced iPad available.
            </p>
            <p>
              If you mainly study, read, watch videos, take notes, and use office apps, iPad Air is usually enough.
              If your work is creative, professional, and performance-heavy, iPad Pro is the better option.
            </p>
            <figure className="my-[14px]">
              <img alt="iPad Air vs iPad Pro" className="w-full block object-contain my-[14px] rounded-[2px] bg-white" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad-13.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">iPad Air is balanced, while iPad Pro is built for professional usage.</figcaption>
            </figure>
          </section>

          <section id="section-9">
            <h1>9. Where to buy a reliable iPad at a good price?</h1>
            <p>
              MIT Zone is a premium Apple authorized retail system in Vietnam, providing authentic Apple products,
              clear product origin, modern shopping experience, and warranty policies based on Apple standards.
              When buying iPad from MIT Zone, users can feel more confident about product quality and after-sales support.
            </p>
            <p>You can experience and order products through the following channels:</p>
            <ul className="list-disc ml-[22px] my-[10px] space-y-[6px] text-[#f1f1f1] text-base leading-[1.65]">
              <li>Online store: <a href="#">mitzone.vn</a></li>
              <li>Support hotline: <a href="#">1900.9696.42</a> from 8:00 to 21:30</li>
            </ul>
            <figure className="my-[14px]">
              <img alt="MIT Zone store" className="w-full block object-cover my-[14px] rounded-[2px]" src="https://cdnv2.tgdd.vn/mwg-static/common/News/1592686/tim-hieu-ipad-14.jpg" />
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">Buy iPad from a reliable store with clear warranty policies.</figcaption>
            </figure>
            <p>iPad purchase and warranty policies at MIT Zone:</p>
            <ul className="list-disc ml-[22px] my-[10px] space-y-[6px] text-[#f1f1f1] text-base leading-[1.65]">
              <li>Authentic Apple products with clear origin.</li>
              <li>Flexible financial solutions such as 0% installment payment or trade-in support.</li>
              <li>Many stores nationwide, making it easier to find and buy when needed.</li>
              <li>Modern shopping space with helpful support staff.</li>
              <li>Fast nationwide delivery and convenient product receiving process.</li>
            </ul>
          </section>

          <section id="section-10">
            <h1>10. How to check an iPad before buying</h1>
            <h2 id="section-10-1">Check box seal, accessories, and physical condition</h2>
            <p>
              When buying a new iPad, first check the box, seal, included accessories, and physical condition.
              The box should be clean and intact, without signs of opening, dents, or resealing. The device should not have
              scratches, dents, stains, or signs of previous use.
            </p>
            <h2 id="section-10-2">Check model, storage, color, and connectivity</h2>
            <p>
              Compare the product name, color, storage capacity, and Wi-Fi or cellular option with the information
              on the invoice, box, and actual device. Some iPad models look similar, so checking model information carefully
              helps avoid buying the wrong version.
            </p>
            <h2 id="section-10-3">Check serial number and warranty status</h2>
            <p>
              Check the serial number on the device and box, then verify warranty status through Apple’s coverage check page.
              This helps confirm whether the device has clear origin and whether it has been activated before.
            </p>
            <h2 id="section-10-4">Check first activation and device condition</h2>
            <p>
              A new iPad should show the initial setup screen when first turned on. If the device is already logged into
              an Apple ID, already on the home screen, or asks for an unknown password, you should check with the seller immediately.
            </p>
            <p>
              You should also test the display, speakers, cameras, microphones, buttons, charging port, Wi-Fi,
              Bluetooth, Apple Pencil connection, keyboard connection, Touch ID or Face ID, and screen touch response.
            </p>
            <h2 id="section-10-5">Choose stores with clear invoices and policies</h2>
            <p>
              For a new iPad, users should prioritize buying from Apple Store, authorized resellers such as MIT Zone,
              or sellers that provide clear invoices, return policies, warranty policies, and technical support.
              This helps reduce the risk of buying products with unclear origin.
            </p>
            <figure className="my-[14px]">
             
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">Check model, warranty, activation, and physical condition before buying an iPad.</figcaption>
            </figure>
          </section>

          <section id="section-11">
            <h1>11. Basic iPad guide for beginners</h1>
            <h2 id="section-11-1">Get familiar with the iPadOS interface</h2>
            <p>
              When starting to use an iPad, you should first get familiar with the Home Screen, Dock,
              App Library, Control Center, Settings app, multitasking view, and notification center.
              These areas help you open apps, adjust quick settings, manage notifications, and move around the device easily.
            </p>
            <h2 id="section-11-2">Use Files to manage documents</h2>
            <p>
              Files is the main file management app on iPadOS. You can use it to organize documents,
              open folders, connect cloud services, access iCloud Drive, move files, create folders,
              and manage downloads. Learning the Files app makes iPad more useful for study and work.
            </p>
            <h2 id="section-11-3">Use Apple Pencil for notes and drawing</h2>
            <p>
              Apple Pencil helps users write notes, highlight documents, draw diagrams, sketch ideas,
              solve exercises, and mark PDFs directly on the screen. It is one of the most important accessories
              for students and creative users.
            </p>
            <h2 id="section-11-4">Use Control Center for quick actions</h2>
            <p>
              Control Center allows users to quickly adjust Wi-Fi, Bluetooth, brightness, sound,
              Focus mode, screen rotation, keyboard brightness, screen recording, and other important settings.
            </p>
            <h2 id="section-11-5">Remember basic gestures and shortcuts</h2>
            <p>
              New iPad users should learn gestures such as swipe up to go Home, swipe and hold for multitasking,
              drag apps for Split View, use three fingers to copy and paste, and switch between apps quickly.
              If using a keyboard, shortcuts such as Command + Space, Command + Tab, Command + C, and Command + V are useful.
            </p>
            <h2 id="section-11-6">Set up Touch ID or Face ID and initial security</h2>
            <p>
              During the first setup, users should create a secure passcode, enable Touch ID or Face ID if supported,
              sign in with Apple ID, turn on Find My iPad, set up iCloud backup, and check privacy permissions.
            </p>
          </section>

          <section id="section-12">
            <h1>12. Frequently asked questions</h1>
            <h2 id="section-12-1">1. Can iPad replace a laptop?</h2>
            <p>
              It depends on your work. iPad can replace a laptop for note-taking, reading, online learning,
              media consumption, drawing, light office work, emails, and basic documents. However, for advanced programming,
              desktop software, complex file workflows, or heavy multitasking, a laptop is still more suitable.
            </p>
            <h2 id="section-12-2">2. Should students buy iPad?</h2>
            <p>
              Yes. iPad is suitable for students because it supports digital notes, PDF annotation,
              online classes, textbooks, learning apps, presentations, and Apple Pencil. It can reduce the need
              for paper notebooks and make study materials easier to organize.
            </p>
            <p>Recommended iPad options for students:</p>
            <ul className="list-disc ml-[22px] my-[10px] space-y-[6px] text-[#f1f1f1] text-base leading-[1.65]">
              <li><a href="#">iPad standard</a> for basic study and entertainment</li>
              <li><a href="#">iPad Air</a> for better performance and long-term use</li>
              <li><a href="#">iPad mini</a> for compact reading and note-taking</li>
            </ul>
            <figure className="my-[14px]">
           
              <figcaption className="mt-2 text-center text-[13px] leading-[1.45] text-white/70 italic">iPad is suitable for students and learning needs.</figcaption>
            </figure>
            <h2 id="section-12-3">3. Is iPad easy for beginners?</h2>
            <p>
              Yes. iPadOS has a simple touch interface and is easy to learn. New users may need a short time
              to get used to gestures, Control Center, Files, multitasking, Apple Pencil, and keyboard shortcuts.
            </p>
            <h2 id="section-12-4">4. Can iPad use Microsoft Office?</h2>
            <p>
              Yes. iPad supports Microsoft Word, Excel, PowerPoint, OneNote, Outlook, Google Docs,
              Google Sheets, Notion, Canva, and many other productivity apps.
            </p>
            <h2 id="section-12-5">5. Does iPad support Vietnamese?</h2>
            <p>
              Yes. iPad supports Vietnamese interface, Vietnamese keyboard input, dictation options,
              and many language settings, making it easy for Vietnamese users to set up and use.
            </p>
            <h2 id="section-12-6">6. Which iPad is suitable for students?</h2>
            <p>
              If the priority is price and basic learning, the standard iPad is a good option.
              If the user wants stronger performance, better long-term value, and better accessory support,
              iPad Air is more suitable. If portability is the top priority, iPad mini is worth considering.
            </p>
            <h2 id="section-12-7">7. Can iPad play games?</h2>
            <p>
              Yes. iPad can play many mobile games smoothly, especially on newer models with stronger chips.
              However, it is not the same as a gaming laptop or desktop for PC games.
            </p>
            <h2 id="section-12-8">8. Is iPad good for drawing?</h2>
            <p>
              Yes. iPad is one of the best tablets for drawing because it supports Apple Pencil,
              has strong drawing apps, good touch response, and high-quality displays. iPad Pro is the best choice
              for professional artists, while iPad Air is enough for most students and creative beginners.
            </p>
            <h2 id="section-12-9">9. Is iPad the same as iPad Pro?</h2>
            <p>
              No. iPad is the general tablet family from Apple, while iPad Pro is the highest-end product line
              inside the iPad family. iPad Pro has stronger performance, better display, and more professional features.
            </p>
            <h2 id="section-12-10">10. Should you buy a used iPad?</h2>
            <p>
              Yes, you can buy a used iPad if the device has clear origin, good physical condition,
              valid serial number, no iCloud lock, good battery condition, working screen, working speakers,
              working cameras, and clear seller warranty. However, buying from a reliable store is safer.
            </p>
            <p className="italic text-[#f0f0f0] mt-[14px]">
              In general, iPad is a suitable choice for users who need a portable tablet with a large screen,
              smooth performance, Apple Pencil support, keyboard compatibility, long battery life,
              and strong Apple ecosystem connection. If you are looking for an authentic iPad with the right configuration
              and reliable after-sales support, MIT Zone is a good place to compare products and choose quickly.
            </p>
          </section>

          {!expanded && (
            <div className="absolute left-0 right-0 bottom-0 h-[190px] pointer-events-none bg-[linear-gradient(to_bottom,rgba(62,62,63,0),rgba(62,62,63,0.78),#3e3e3f)]"></div>
          )}
        </div>

        <div className="flex items-center justify-center mt-[22px]">
          <button
            type="button"
            onClick={handleReadMore}
            className="min-w-[150px] h-[38px] px-[18px] border-0 outline-0 rounded-full bg-transparent text-[#1683f3] text-[15px] font-medium cursor-pointer flex items-center justify-center gap-2 transition duration-300 hover:text-[#4aa3ff] hover:underline"
          >
            <span>{expanded ? "Collapse" : "Read more"}</span>
            <i
              className={`fa-solid ${expanded ? "fa-chevron-up" : "fa-chevron-down"} text-xs transition-transform duration-300`}
            ></i>
          </button>
        </div>
      </article>
    </main>
  );
};

export default IPadInformation;
