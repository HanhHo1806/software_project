export default function Cart() {
  return (
    <div className="min-h-screen bg-[#eeeeee] text-[#333] font-['Helvetica_Neue',Helvetica,Arial,sans-serif] antialiased">
      <main className="w-full min-h-screen bg-[#eeeeee] pt-5 pb-[60px] max-md:p-0">
        {/* TOP */}
        <div className="w-full max-w-[620px] mx-auto mb-[14px] grid grid-cols-[1fr_auto_1fr] items-center max-md:max-w-full max-md:mb-0 max-md:px-4 max-md:py-[14px]">
          <a
            href="#"
            className="justify-self-start inline-flex items-center gap-1.5 text-[#333] text-[14px] no-underline"
          >
            <i className="fa-solid fa-chevron-left text-[11px]"></i>
            Back to home
          </a>

          <h1 className="justify-self-center text-[#333] text-[15px] font-medium">
            Your cart
          </h1>

          <div></div>
        </div>

        {/* CONTAINER */}
        <div className="w-full max-w-[620px] mx-auto bg-white rounded-xl overflow-hidden shadow-[0_16px_45px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.03)] max-md:max-w-full max-md:rounded-none max-md:shadow-none">
          {/* PRODUCT LIST */}
          <section className="w-full bg-white px-[30px] pt-[22px] pb-[18px] border-b-4 border-[#eeeeee] max-md:px-4 max-md:py-[18px]">
            {/* PRODUCT ITEM 1 */}
            <div className="grid grid-cols-[76px_1fr_105px] gap-[18px] items-start pb-5 mb-5 border-b border-[#eeeeee] max-md:grid-cols-[72px_1fr]">
              <div className="text-center">
                <div className="w-[72px] h-[88px] mx-auto mb-1.5 flex items-center justify-center">
                  <img
                    className="block max-w-[72px] max-h-[88px] object-contain"
                    src="https://cdn.tgdd.vn/Products/Images/42/342678/s16/iphone-17-blue-thumb-650x650.png"
                    alt="iPhone 17"
                  />
                </div>

                <button
                  className="h-[21px] px-[9px] rounded-[5px] border-none outline-none cursor-pointer bg-[#f4f4f4] text-[#999] text-[12px]"
                  type="button"
                >
                  × Remove
                </button>
              </div>

              <div>
                <h2 className="mb-1.5 text-[#222] text-[16px] font-medium">
                  iPhone 17 256GB
                </h2>

                <p className="mb-2.5 text-[#555] text-[13px]">
                  Online special deal{" "}
                  <span className="text-[#1683ff]">View details</span>{" "}
                  <i className="fa-solid fa-chevron-down text-[#1683ff] text-[10px]"></i>
                </p>

                <div>
                  <p className="mb-[5px] text-[#222] text-[14px] font-bold">
                    Choose 1 of 2:
                  </p>

                  <label className="mb-1.5 grid grid-cols-[18px_1fr] gap-[7px] items-start text-[#333] text-[14px] leading-[1.35] cursor-pointer">
                    <input className="peer hidden" type="radio" name="promo1" defaultChecked />
                    <span className="relative mt-px w-4 h-4 rounded-full border border-[#999] bg-white peer-checked:border-[#333] after:content-[''] after:absolute after:inset-[3px] after:rounded-full peer-checked:after:bg-[#333]"></span>
                    <p>Discount 400,000đ already included in product price</p>
                  </label>

                  <label className="mb-1.5 grid grid-cols-[18px_1fr] gap-[7px] items-start text-[#333] text-[14px] leading-[1.35] cursor-pointer">
                    <input className="peer hidden" type="radio" name="promo1" />
                    <span className="relative mt-px w-4 h-4 rounded-full border border-[#999] bg-white peer-checked:border-[#333] after:content-[''] after:absolute after:inset-[3px] after:rounded-full peer-checked:after:bg-[#333]"></span>
                    <p>
                      Gift voucher for accessories, smartwatches, or fashion watches
                      worth 500,000đ
                    </p>
                  </label>

                  <button
                    className="mt-[5px] border-none outline-none cursor-pointer bg-transparent text-[#222] text-[14px]"
                    type="button"
                  >
                    and 6 more promotions
                    <i className="fa-solid fa-chevron-down ml-1 text-[10px]"></i>
                  </button>
                </div>

                <div className="mt-[14px] flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-3">
                  <div className="relative w-[132px] group">
                    <button
                      className="w-full h-9 px-3 rounded-[9px] border border-[#dddddd] bg-white text-[#333] text-[14px] flex items-center justify-between cursor-pointer group-focus-within:border-[#1683ff] group-focus-within:shadow-[0_0_0_3px_rgba(22,131,255,0.12)]"
                      type="button"
                    >
                      <span>Blue Mist</span>
                      <i className="fa-solid fa-chevron-down text-[10px] transition-transform duration-200"></i>
                    </button>

                    <div className="absolute top-[calc(100%+6px)] left-0 z-20 w-[150px] p-1.5 rounded-[10px] bg-[#3f3f3f] shadow-[0_16px_30px_rgba(0,0,0,0.28),0_0_0_1px_rgba(255,255,255,0.08)] opacity-0 invisible -translate-y-[5px] pointer-events-none transition duration-[180ms] ease-in-out group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:pointer-events-auto">
                      <button className="w-full h-[29px] px-2.5 rounded-md bg-[#4c8df6] text-white text-left text-[14px]" type="button">
                        Blue Mist
                      </button>
                      <button className="w-full h-[29px] px-2.5 rounded-md bg-transparent text-white text-left text-[14px] hover:bg-[#4c8df6]" type="button">
                        Black
                      </button>
                      <button className="w-full h-[29px] px-2.5 rounded-md bg-transparent text-white text-left text-[14px] hover:bg-[#4c8df6]" type="button">
                        White
                      </button>
                      <button className="w-full h-[29px] px-2.5 rounded-md bg-transparent text-white text-left text-[14px] hover:bg-[#4c8df6]" type="button">
                        Pink
                      </button>
                    </div>
                  </div>

                  <div className="inline-flex items-center">
                    <button className="w-6 h-6 border border-[#dddddd] rounded-l-[5px] bg-white text-[#666] text-[16px] cursor-pointer" type="button">
                      −
                    </button>
                    <span className="w-7 h-6 border-y border-[#dddddd] inline-flex items-center justify-center text-[14px]">
                      1
                    </span>
                    <button className="w-6 h-6 border border-[#dddddd] rounded-r-[5px] bg-white text-[#666] text-[16px] cursor-pointer" type="button">
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="text-right max-md:col-span-full max-md:text-left">
                <strong className="block text-[#222] text-[16px] font-extrabold">
                  24.490.000đ
                </strong>
              </div>
            </div>

            {/* PRODUCT ITEM 2 */}
            <div className="grid grid-cols-[76px_1fr_105px] gap-[18px] items-start pb-5 mb-0 border-b border-[#eeeeee] max-md:grid-cols-[72px_1fr]">
              <div className="text-center">
                <div className="w-[72px] h-[88px] mx-auto mb-1.5 flex items-center justify-center">
                  <img
                    className="block max-w-[72px] max-h-[88px] object-contain"
                    src="https://cdn.tgdd.vn/Products/Images/42/342679/s16/iphone-17-pro-max-cam-thumb-650x650.png"
                    alt="iPhone 17 Pro Max"
                  />
                </div>

                <button
                  className="h-[21px] px-[9px] rounded-[5px] border-none outline-none cursor-pointer bg-[#f4f4f4] text-[#999] text-[12px]"
                  type="button"
                >
                  × Remove
                </button>
              </div>

              <div>
                <h2 className="mb-1.5 text-[#222] text-[16px] font-medium">
                  iPhone 17 Pro Max 256GB
                </h2>

                <div>
                  <p className="mb-[5px] text-[#222] text-[14px] font-bold">
                    Choose 1 of 2:
                  </p>

                  <label className="mb-1.5 grid grid-cols-[18px_1fr] gap-[7px] items-start text-[#333] text-[14px] leading-[1.35] cursor-pointer">
                    <input className="peer hidden" type="radio" name="promo2" defaultChecked />
                    <span className="relative mt-px w-4 h-4 rounded-full border border-[#999] bg-white peer-checked:border-[#333] after:content-[''] after:absolute after:inset-[3px] after:rounded-full peer-checked:after:bg-[#333]"></span>
                    <p>Discount 1,000,000đ already included in product price</p>
                  </label>

                  <label className="mb-1.5 grid grid-cols-[18px_1fr] gap-[7px] items-start text-[#333] text-[14px] leading-[1.35] cursor-pointer">
                    <input className="peer hidden" type="radio" name="promo2" />
                    <span className="relative mt-px w-4 h-4 rounded-full border border-[#999] bg-white peer-checked:border-[#333] after:content-[''] after:absolute after:inset-[3px] after:rounded-full peer-checked:after:bg-[#333]"></span>
                    <p>
                      Gift voucher for accessories, smartwatches, or fashion watches
                      worth 1,300,000đ
                    </p>
                  </label>

                  <button
                    className="mt-[5px] border-none outline-none cursor-pointer bg-transparent text-[#222] text-[14px]"
                    type="button"
                  >
                    and 7 more promotions
                    <i className="fa-solid fa-chevron-down ml-1 text-[10px]"></i>
                  </button>
                </div>

                <div className="mt-[14px] flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-3">
                  <div className="relative w-[132px] group">
                    <button
                      className="w-full h-9 px-3 rounded-[9px] border border-[#dddddd] bg-white text-[#333] text-[14px] flex items-center justify-between cursor-pointer group-focus-within:border-[#1683ff] group-focus-within:shadow-[0_0_0_3px_rgba(22,131,255,0.12)]"
                      type="button"
                    >
                      <span>Cosmic Orange</span>
                      <i className="fa-solid fa-chevron-down text-[10px] transition-transform duration-200"></i>
                    </button>

                    <div className="absolute top-[calc(100%+6px)] left-0 z-20 w-[150px] p-1.5 rounded-[10px] bg-[#3f3f3f] shadow-[0_16px_30px_rgba(0,0,0,0.28),0_0_0_1px_rgba(255,255,255,0.08)] opacity-0 invisible -translate-y-[5px] pointer-events-none transition duration-[180ms] ease-in-out group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:pointer-events-auto">
                      <button className="w-full h-[29px] px-2.5 rounded-md bg-[#4c8df6] text-white text-left text-[14px]" type="button">
                        Cosmic Orange
                      </button>
                      <button className="w-full h-[29px] px-2.5 rounded-md bg-transparent text-white text-left text-[14px] hover:bg-[#4c8df6]" type="button">
                        Dark Blue
                      </button>
                      <button className="w-full h-[29px] px-2.5 rounded-md bg-transparent text-white text-left text-[14px] hover:bg-[#4c8df6]" type="button">
                        Silver
                      </button>
                      <button className="w-full h-[29px] px-2.5 rounded-md bg-transparent text-white text-left text-[14px] hover:bg-[#4c8df6]" type="button">
                        Black
                      </button>
                    </div>
                  </div>

                  <div className="inline-flex items-center">
                    <button className="w-6 h-6 border border-[#dddddd] rounded-l-[5px] bg-white text-[#666] text-[16px] cursor-pointer" type="button">
                      −
                    </button>
                    <span className="w-7 h-6 border-y border-[#dddddd] inline-flex items-center justify-center text-[14px]">
                      1
                    </span>
                    <button className="w-6 h-6 border border-[#dddddd] rounded-r-[5px] bg-white text-[#666] text-[16px] cursor-pointer" type="button">
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="text-right max-md:col-span-full max-md:text-left">
                <strong className="block text-[#222] text-[16px] font-extrabold">
                  36.990.000đ
                </strong>
                <span className="block text-[#888] text-[14px] line-through">
                  37.990.000đ
                </span>
              </div>
            </div>

            {/* SUBTOTAL */}
            <div className="pt-0.5 flex items-center justify-between text-[#333] text-[15px]">
              <strong>Subtotal (2 items):</strong>
              <strong>61.480.000đ</strong>
            </div>
          </section>

          {/* CUSTOMER INFO */}
          <section className="w-full bg-white px-[30px] py-[22px] border-b-4 border-[#eeeeee] max-md:px-4 max-md:py-[18px]">
            <h3 className="mb-[14px] text-[#333] text-[16px] font-bold">
              Customer information
            </h3>

            <div className="mb-[14px] flex items-center gap-[34px]">
              <label className="inline-flex items-center gap-[7px] text-[#333] text-[14px] cursor-pointer">
                <input className="peer hidden" type="radio" name="gender" />
                <span className="relative w-4 h-4 rounded-full border border-[#888] bg-white after:content-[''] after:absolute after:inset-[3px] after:rounded-full peer-checked:after:bg-[#333]"></span>
                Mr.
              </label>

              <label className="inline-flex items-center gap-[7px] text-[#333] text-[14px] cursor-pointer">
                <input className="peer hidden" type="radio" name="gender" />
                <span className="relative w-4 h-4 rounded-full border border-[#888] bg-white after:content-[''] after:absolute after:inset-[3px] after:rounded-full peer-checked:after:bg-[#333]"></span>
                Ms.
              </label>
            </div>

            <div className="grid grid-cols-2 gap-[14px] max-md:grid-cols-1">
              <input
                className="w-full h-12 px-[14px] rounded-xl border border-[#dddddd] bg-white text-[#333] text-[14px] outline-none placeholder:text-[#444]"
                type="text"
                placeholder="Full name"
              />
              <input
                className="w-full h-12 px-[14px] rounded-xl border border-[#dddddd] bg-white text-[#333] text-[14px] outline-none placeholder:text-[#444]"
                type="tel"
                placeholder="Phone number"
              />
            </div>
          </section>

          {/* DELIVERY */}
          <section className="w-full bg-white px-[30px] py-[22px] border-b-4 border-[#eeeeee] max-md:px-4 max-md:py-[18px]">
            <h3 className="mb-[14px] text-[#333] text-[16px] font-bold">
              Choose delivery method
            </h3>

            <div className="mb-[14px] flex items-center gap-[34px]">
              <label className="inline-flex items-center gap-[7px] text-[#333] text-[14px] cursor-pointer">
                <input className="peer hidden" type="radio" name="delivery" defaultChecked />
                <span className="relative w-4 h-4 rounded-full border border-[#888] bg-white after:content-[''] after:absolute after:inset-[3px] after:rounded-full peer-checked:after:bg-[#333]"></span>
                Home delivery
              </label>

              <label className="inline-flex items-center gap-[7px] text-[#333] text-[14px] cursor-pointer">
                <input className="peer hidden" type="radio" name="delivery" />
                <span className="relative w-4 h-4 rounded-full border border-[#888] bg-white after:content-[''] after:absolute after:inset-[3px] after:rounded-full peer-checked:after:bg-[#333]"></span>
                Pick up at store
              </label>
            </div>

            <div className="mb-[18px] p-3 rounded-xl bg-[#f6f6f8]">
              <div className="mb-2.5 grid grid-cols-2 gap-[14px] max-md:grid-cols-1">
                <select className="w-full h-12 px-[14px] rounded-xl border border-[#dddddd] bg-white text-[#333] text-[14px] outline-none">
                  <option>Ho Chi Minh City</option>
                  <option>Ha Noi</option>
                  <option>Da Nang</option>
                </select>

                <select className="w-full h-12 px-[14px] rounded-xl border border-[#dddddd] bg-white text-[#333] text-[14px] outline-none">
                  <option>Select Ward / Commune</option>
                  <option>Ben Nghe Ward</option>
                  <option>Tan Dinh Ward</option>
                </select>
              </div>

              <input
                className="w-full h-12 px-[14px] rounded-xl border border-[#dddddd] bg-white text-[#333] text-[14px] outline-none placeholder:text-[#444]"
                type="text"
                placeholder="House number, street name"
              />
            </div>

            <input
              className="mb-[14px] w-full h-12 px-[14px] rounded-xl border border-[#dddddd] bg-white text-[#333] text-[14px] outline-none placeholder:text-[#444]"
              type="text"
              placeholder="Order note (optional)"
            />

            <div className="grid gap-[9px]">
              <label className="flex items-start gap-2 text-[#333] text-[14px] leading-[1.45] cursor-pointer">
                <input className="peer hidden" type="checkbox" />
                <span className="mt-px w-[17px] h-[17px] rounded border border-[#777] bg-white inline-flex items-center justify-center shrink-0 after:content-['✓'] after:text-[#333] after:text-[13px] after:font-bold after:hidden peer-checked:after:block"></span>
                Another person will receive the order
              </label>

              <label className="flex items-start gap-2 text-[#333] text-[14px] leading-[1.45] cursor-pointer">
                <input className="peer hidden" type="checkbox" />
                <span className="mt-px w-[17px] h-[17px] rounded border border-[#777] bg-white inline-flex items-center justify-center shrink-0 after:content-['✓'] after:text-[#333] after:text-[13px] after:font-bold after:hidden peer-checked:after:block"></span>
                Transfer contacts and data to the new device
              </label>

              <label className="flex items-start gap-2 text-[#333] text-[14px] leading-[1.45] cursor-pointer">
                <input className="peer hidden" type="checkbox" />
                <span className="mt-px w-[17px] h-[17px] rounded border border-[#777] bg-white inline-flex items-center justify-center shrink-0 after:content-['✓'] after:text-[#333] after:text-[13px] after:font-bold after:hidden peer-checked:after:block"></span>
                Request company invoice
              </label>
            </div>
          </section>

          {/* SUMMARY */}
          <section className="w-full bg-white px-[30px] py-[22px] border-b-0 max-md:px-4 max-md:py-[18px]">
            <button
              className="min-w-[215px] h-[42px] mb-[14px] px-3 border border-[#dddddd] rounded-[9px] bg-white text-[#333] text-[14px] flex items-center justify-between gap-3 cursor-pointer"
              type="button"
            >
              <span className="flex items-center gap-[9px]">
                <i className="fa-regular fa-clipboard text-[#1683ff]"></i>
                Use discount code
              </span>

              <i className="fa-solid fa-chevron-down"></i>
            </button>

            <div className="min-h-[42px] flex items-center justify-between border-b border-[#eeeeee] text-[#333] text-[14px] font-bold">
              <span>Total:</span>
              <strong className="text-[#ff0000]">61.480.000đ</strong>
            </div>

            <div className="min-h-[42px] flex items-center justify-between border-b border-[#eeeeee] text-[#333] text-[14px]">
              <span>VIP reward points:</span>
              <span>122.960 points</span>
            </div>

            <label className="my-[14px] mb-[18px] flex items-start gap-2 text-[#333] text-[14px] leading-[1.45] cursor-pointer">
              <input className="peer hidden" type="checkbox" defaultChecked />
              <span className="mt-px w-[17px] h-[17px] rounded border border-[#777] bg-white inline-flex items-center justify-center shrink-0 after:content-['✓'] after:text-[#333] after:text-[13px] after:font-bold after:hidden peer-checked:after:block"></span>
              <p>
                I agree with the{" "}
                <a className="text-[#1683ff] no-underline" href="#">
                  personal data processing policy
                </a>{" "}
                of TopZone
              </p>
            </label>

            <button
              className="w-full h-[52px] rounded-xl bg-[#0875dc] text-white text-[15px] font-extrabold transition duration-[250ms] ease-in-out hover:-translate-y-px hover:bg-[#006bd1] hover:shadow-[0_12px_22px_rgba(8,117,220,0.22)]"
              type="button"
            >
              Place order
            </button>

            <p className="mt-3 text-center text-[#333] text-[13px]">
              You can choose a payment method in the next step.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
