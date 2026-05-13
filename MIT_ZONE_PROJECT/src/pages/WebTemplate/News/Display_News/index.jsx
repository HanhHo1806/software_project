export default function DisplayNews() {
  return (
    <div className="min-h-screen bg-[#3b3b3b] text-[#f5f5f5] font-[Arial,Helvetica,sans-serif] mt-15">
      <main className="mx-auto max-w-[1180px] px-5 pb-[70px] pt-[38px] max-[1024px]:max-w-[920px] max-md:px-[14px] max-md:pb-[50px] max-md:pt-6">
        {/* FEATURE NEWS */}
        <section className="mb-9 grid w-full grid-cols-[2fr_1fr] gap-2 max-[1024px]:grid-cols-1">
          <article className="group relative h-[385px] cursor-pointer overflow-hidden rounded-l-[18px] bg-[#222] max-[1024px]:h-[380px] max-[1024px]:rounded-[18px] max-md:h-[310px] max-[480px]:h-[255px]">
            <img
              className="block h-full w-full object-cover transition-transform duration-[350ms] ease-in-out group-hover:scale-[1.035]"
              src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/tham-gia-group-demo-tai-topzone-trai-nghiem-cong-1639139666079229669.jpg"
              alt="MIT Zone workshop"
            />

            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92),rgba(0,0,0,0.45),rgba(0,0,0,0.08))]" />

            <h1 className="absolute bottom-[26px] left-7 right-7 text-[27px] font-bold leading-[1.18] tracking-[-0.3px] text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.75)] max-md:bottom-[18px] max-md:left-[18px] max-md:right-[18px] max-md:text-[22px] max-md:leading-[1.2] max-[480px]:text-[19px]">
              Join the MIT Zone Group Demo: Experience New Technology on MacBook Neo, MacBook Air and iPad
            </h1>
          </article>

          <div className="flex flex-col gap-2 max-[1024px]:grid max-[1024px]:grid-cols-2 max-md:grid-cols-1">
            <article className="group relative h-[188.5px] cursor-pointer overflow-hidden rounded-tr-[18px] bg-[#222] max-[1024px]:h-[210px] max-[1024px]:rounded-2xl max-md:h-[210px] max-[480px]:h-[185px]">
              <img
                className="block h-full w-full object-cover transition-transform duration-[350ms] ease-in-out group-hover:scale-[1.035]"
                src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1592318/sim-chua-xac-thuc-2639116804564569672.jpg"
                alt="Skibidi Tower Defense"
              />

              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92),rgba(0,0,0,0.45),rgba(0,0,0,0.08))]" />

              <h2 className="absolute bottom-[22px] left-[22px] right-[18px] text-[18px] font-bold leading-[1.22] tracking-[-0.2px] text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.75)] max-md:bottom-[18px] max-md:left-[18px] max-md:right-[18px] max-md:text-[17px] max-[480px]:text-[16px]">
                Latest Skibidi Tower Defense Codes for May 2026, Updated Continuously
              </h2>
            </article>

            <article className="group relative h-[188.5px] cursor-pointer overflow-hidden rounded-br-[18px] bg-[#222] max-[1024px]:h-[210px] max-[1024px]:rounded-2xl max-md:h-[210px] max-[480px]:h-[185px]">
              <img
                className="block h-full w-full object-cover transition-transform duration-[350ms] ease-in-out group-hover:scale-[1.035]"
                src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1593308/code-cach-nhap-code-hunt-giant-fish-thumb639138523544464487.jpg"
                alt="Hunt Giant Fish"
              />

              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92),rgba(0,0,0,0.45),rgba(0,0,0,0.08))]" />

              <h2 className="absolute bottom-[22px] left-[22px] right-[18px] text-[18px] font-bold leading-[1.22] tracking-[-0.2px] text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.75)] max-md:bottom-[18px] max-md:left-[18px] max-md:right-[18px] max-md:text-[17px] max-[480px]:text-[16px]">
                Latest Hunt Giant Fish Codes for May 2026 and How to Redeem Them
              </h2>
            </article>
          </div>
        </section>

        {/* NEWS LIST */}
        <section className="w-[740px] max-[1024px]:w-full">
          <article className="group grid grid-cols-[300px_1fr] gap-[18px] border-b border-white/12 py-[14px] max-[1024px]:grid-cols-[280px_1fr] max-md:grid-cols-1 max-md:gap-2.5">
            <div className="h-[168px] w-[300px] overflow-hidden rounded-[7px] bg-[#222] max-[1024px]:h-[158px] max-[1024px]:w-[280px] max-md:aspect-video max-md:h-auto max-md:w-full">
              <img
                className="block h-full w-full object-cover transition-transform duration-[250ms] ease-in-out group-hover:scale-[1.035]"
                src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1592392/ios-26-5-beta-2-2639117603852536327.jpg"
                alt="Apple Releases iOS 26.5 Beta 2"
              />
            </div>

            <div className="pt-0.5">
              <a
                href="#"
                className="block text-[21px] font-bold leading-[1.22] tracking-[-0.2px] text-[#f2f2f2] no-underline transition-colors duration-200 hover:text-[#2997ff] max-[1024px]:text-[20px] max-md:text-[19px] max-[480px]:text-[18px]"
              >
                Apple Releases iOS 26.5 Beta 2: Apple Maps and Cross-Platform Message Security Take Center Stage
              </a>

              <p className="mt-[14px] text-[13px] text-[#a0a0a0] max-md:mt-[9px]">14/04</p>
            </div>
          </article>

          <article className="group grid grid-cols-[300px_1fr] gap-[18px] border-b border-white/12 py-[14px] max-[1024px]:grid-cols-[280px_1fr] max-md:grid-cols-1 max-md:gap-2.5">
            <div className="h-[168px] w-[300px] overflow-hidden rounded-[7px] bg-[#222] max-[1024px]:h-[158px] max-[1024px]:w-[280px] max-md:aspect-video max-md:h-auto max-md:w-full">
              <img
                className="block h-full w-full object-cover transition-transform duration-[250ms] ease-in-out group-hover:scale-[1.035]"
                src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1592318/sim-chua-xac-thuc-2639116804564569672.jpg"
                alt="SIM biometric verification"
              />
            </div>

            <div className="pt-0.5">
              <a
                href="#"
                className="block text-[21px] font-bold leading-[1.22] tracking-[-0.2px] text-[#f2f2f2] no-underline transition-colors duration-200 hover:text-[#2997ff] max-[1024px]:text-[20px] max-md:text-[19px] max-[480px]:text-[18px]"
              >
                Final 48-Hour Countdown: Millions of SIM Cards Without Biometric Verification Will Be Deactivated from April 15
              </a>

              <p className="mt-[14px] text-[13px] text-[#a0a0a0] max-md:mt-[9px]">13/04</p>
            </div>
          </article>

          <article className="group grid grid-cols-[300px_1fr] gap-[18px] border-b border-white/12 py-[14px] max-[1024px]:grid-cols-[280px_1fr] max-md:grid-cols-1 max-md:gap-2.5">
            <div className="h-[168px] w-[300px] overflow-hidden rounded-[7px] bg-[#222] max-[1024px]:h-[158px] max-[1024px]:w-[280px] max-md:aspect-video max-md:h-auto max-md:w-full">
              <img
                className="block h-full w-full object-cover transition-transform duration-[250ms] ease-in-out group-hover:scale-[1.035]"
                src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1591734/so-sanh-iphone-17e-va-iphone-16-2639108107946456059.jpg"
                alt="iPhone 17e vs iPhone 16"
              />
            </div>

            <div className="pt-0.5">
              <a
                href="#"
                className="block text-[21px] font-bold leading-[1.22] tracking-[-0.2px] text-[#f2f2f2] no-underline transition-colors duration-200 hover:text-[#2997ff] max-[1024px]:text-[20px] max-md:text-[19px] max-[480px]:text-[18px]"
              >
                iPhone 17e vs iPhone 16 Comparison: Is the A19 Chip or Modern Dynamic Island Display More Worth It?
              </a>

              <p className="mt-[14px] text-[13px] text-[#a0a0a0] max-md:mt-[9px]">12/04</p>
            </div>
          </article>

          <article className="group grid grid-cols-[300px_1fr] gap-[18px] border-b border-white/12 py-[14px] max-[1024px]:grid-cols-[280px_1fr] max-md:grid-cols-1 max-md:gap-2.5">
            <div className="h-[168px] w-[300px] overflow-hidden rounded-[7px] bg-[#222] max-[1024px]:h-[158px] max-[1024px]:w-[280px] max-md:aspect-video max-md:h-auto max-md:w-full">
              <img
                className="block h-full w-full object-cover transition-transform duration-[250ms] ease-in-out group-hover:scale-[1.035]"
                src="https://cdnv2.tgdd.vn/mwg-static/tgdd/News/Thumb/1592052/gia-so-dien-thoai-6639114246937221697.jpg"
                alt="AI phone number spoofing"
              />
            </div>

            <div className="pt-0.5">
              <a
                href="#"
                className="block text-[21px] font-bold leading-[1.22] tracking-[-0.2px] text-[#f2f2f2] no-underline transition-colors duration-200 hover:text-[#2997ff] max-[1024px]:text-[20px] max-md:text-[19px] max-[480px]:text-[18px]"
              >
                Warning: Dangerous AI-Powered Phone Number Spoofing Techniques You Should Know About
              </a>

              <p className="mt-[14px] text-[13px] text-[#a0a0a0] max-md:mt-[9px]">09/04</p>
            </div>
          </article>

          <article className="group grid grid-cols-[300px_1fr] gap-[18px] border-b border-white/12 py-[14px] max-[1024px]:grid-cols-[280px_1fr] max-md:grid-cols-1 max-md:gap-2.5">
            <div className="h-[168px] w-[300px] overflow-hidden rounded-[7px] bg-[#222] max-[1024px]:h-[158px] max-[1024px]:w-[280px] max-md:aspect-video max-md:h-auto max-md:w-full">
              <img
                className="block h-full w-full object-cover transition-transform duration-[250ms] ease-in-out group-hover:scale-[1.035]"
                src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1592034/ios-26-4-1-2639113271463408971.jpg"
                alt="iOS 26.4.1 update"
              />
            </div>

            <div className="pt-0.5">
              <a
                href="#"
                className="block text-[21px] font-bold leading-[1.22] tracking-[-0.2px] text-[#f2f2f2] no-underline transition-colors duration-200 hover:text-[#2997ff] max-[1024px]:text-[20px] max-md:text-[19px] max-[480px]:text-[18px]"
              >
                Apple Releases Emergency iOS 26.4.1 Update: iCloud Fixes, Better Multitasking Stability and Key Details
              </a>

              <p className="mt-[14px] text-[13px] text-[#a0a0a0] max-md:mt-[9px]">09/04</p>
            </div>
          </article>

          <article className="group grid grid-cols-[300px_1fr] gap-[18px] border-b border-white/12 py-[14px] max-[1024px]:grid-cols-[280px_1fr] max-md:grid-cols-1 max-md:gap-2.5">
            <div className="h-[168px] w-[300px] overflow-hidden rounded-[7px] bg-[#222] max-[1024px]:h-[158px] max-[1024px]:w-[280px] max-md:aspect-video max-md:h-auto max-md:w-full">
              <img
                className="block h-full w-full object-cover transition-transform duration-[250ms] ease-in-out group-hover:scale-[1.035]"
                src="https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1591951/doi-ten-gmail-2639112534079782009.jpg"
                alt="Gmail name changes"
              />
            </div>

            <div className="pt-0.5">
              <a
                href="#"
                className="block text-[21px] font-bold leading-[1.22] tracking-[-0.2px] text-[#f2f2f2] no-underline transition-colors duration-200 hover:text-[#2997ff] max-[1024px]:text-[20px] max-md:text-[19px] max-[480px]:text-[18px]"
              >
                Goodbye to Old Email Accounts: Google Allows Gmail Name Changes After 20 Years While Keeping All Data Safe
              </a>

              <p className="mt-[14px] text-[13px] text-[#a0a0a0] max-md:mt-[9px]">08/04</p>
            </div>
          </article>
        </section>

        {/* SHOW MORE */}
        <div className="mt-7 flex w-[740px] justify-center max-[1024px]:w-full">
          <button
            className="flex h-[52px] min-w-[260px] cursor-pointer items-center justify-center gap-2 rounded-[14px] border-none bg-[#2d2d2d] text-[15px] font-semibold text-[#f5f5f5] transition duration-[250ms] ease-in-out hover:-translate-y-0.5 hover:bg-[#333] max-[480px]:w-full"
            type="button"
          >
            Show more
            <i className="fa-solid fa-chevron-down"></i>
          </button>
        </div>
      </main>
    </div>
  );
}
