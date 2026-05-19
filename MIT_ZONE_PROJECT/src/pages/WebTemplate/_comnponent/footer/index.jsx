import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer
            className="
                w-full
                bg-[#101010]
                py-[36px]
                pb-[46px]
                text-white
            

                max-[768px]:py-8
                max-[768px]:pb-10
            "
        >
            <div
                className="
                    mx-auto
                    max-w-[1200px]
                    px-4

                    max-[1024px]:max-w-[900px]
                "
            >
                {/* FOOTER LOGO */}
                <div
                    className="
                        mb-[38px]
                        flex
                        items-center
                        gap-6

                        max-[768px]:mb-8
                        max-[768px]:gap-[18px]

                        max-[480px]:items-start
                        max-[480px]:gap-[14px]
                    "
                >
                    <Link
                        to="/"
                        className="
                            text-[40px]
                            font-medium
                            italic
                            leading-none
                            tracking-[-2px]
                            text-white
                            no-underline

                            max-[1024px]:text-[36px]

                            max-[768px]:text-[30px]
                            max-[768px]:tracking-[-1.5px]

                            max-[480px]:text-[28px]
                        "
                    >
                        MIT
                        <span className="text-[#ec1c24]">Z</span>
                        <span className="text-[#00a651]">O</span>
                        <span className="text-[#00aeef]">N</span>
                        <span className="text-[#ec008c]">E</span>
                    </Link>

                    <div
                        className="
                            h-14
                            w-px
                            bg-[#bfbfbf]

                            max-[768px]:h-[46px]
                            max-[480px]:h-[42px]
                        "
                    ></div>

                    <div className="flex flex-col items-center text-white">
                        <i
                            className="
                                fa-brands
                                fa-apple
                                mb-[6px]
                                text-[24px]

                                max-[1024px]:text-[23px]

                                max-[768px]:mb-[5px]
                                max-[768px]:text-[22px]

                                max-[480px]:text-[20px]
                            "
                        ></i>

                        <p
                            className="
                                text-[15px]
                                font-normal
                                leading-[1.15]

                                max-[1024px]:text-sm
                                max-[768px]:text-[13px]
                                max-[480px]:text-xs
                            "
                        >
                            Premium <br />
                            Reseller
                        </p>
                    </div>
                </div>

                {/* FOOTER CONTENT */}
                <div
                    className="
                        grid
                        grid-cols-[1.45fr_1fr_1.2fr_1.2fr_1fr]
                        gap-[42px]

                        max-[1024px]:grid-cols-3
                        max-[1024px]:gap-[34px]

                        max-[768px]:grid-cols-2
                        max-[768px]:gap-x-[22px]
                        max-[768px]:gap-y-7

                        max-[480px]:grid-cols-1
                        max-[480px]:gap-6
                    "
                >
                    {/* COLUMN 1 */}
                    <ul className="list-none">
                        <li
                            className="
                                mb-2
                                text-[15px]
                                font-bold
                                leading-[1.9]
                                text-white

                                max-[768px]:text-sm
                            "
                        >
                            Hotline
                        </li>

                        <li
                            className="
                                text-sm
                                leading-[1.9]
                                text-[#d7d7d7]

                                max-[768px]:text-[13px]
                            "
                        >
                            Purchase:
                            <span className="font-medium text-[#1683f3]">
                                {" "}
                                1900.9696.42
                            </span>{" "}
                            (8:00 AM - 9:30 PM)
                        </li>

                        <li
                            className="
                                text-sm
                                leading-[1.9]
                                text-[#d7d7d7]

                                max-[768px]:text-[13px]
                            "
                        >
                            Complaint:
                            <span className="font-medium text-[#1683f3]">
                                {" "}
                                1900.9868.43
                            </span>{" "}
                            (8:00 AM - 9:30 PM)
                        </li>

                        <li
                            className="
                                text-sm
                                leading-[1.9]
                                text-[#d7d7d7]

                                max-[768px]:text-[13px]
                            "
                        >
                            Connect with us
                        </li>

                        <li>
                            <ul className="mt-[10px] flex list-none items-center gap-3">
                                <li className="leading-none">
                                    <a
                                        href="https://www.facebook.com/mitzone"
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label="MIT Zone Facebook"
                                        className="
                                            flex
                                            h-[34px]
                                            w-[34px]
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-[#4a4a4a]
                                            text-[15px]
                                            text-white
                                            no-underline
                                            transition
                                            duration-200
                                            hover:bg-[#666666]
                                            hover:text-white
                                        "
                                    >
                                        <i className="fa-brands fa-facebook-f"></i>
                                    </a>
                                </li>

                                <li className="leading-none">
                                    <a
                                        href="https://www.youtube.com/@mitzone"
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label="MIT Zone YouTube"
                                        className="
                                            flex
                                            h-[34px]
                                            w-[34px]
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-[#4a4a4a]
                                            text-[15px]
                                            text-white
                                            no-underline
                                            transition
                                            duration-200
                                            hover:bg-[#666666]
                                            hover:text-white
                                        "
                                    >
                                        <i className="fa-brands fa-youtube"></i>
                                    </a>
                                </li>

                                <li className="leading-none">
                                    <a
                                        href="https://x.com/mitzone"
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label="MIT Zone X"
                                        className="
                                            flex
                                            h-[34px]
                                            w-[34px]
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-[#4a4a4a]
                                            text-[15px]
                                            text-white
                                            no-underline
                                            transition
                                            duration-200
                                            hover:bg-[#666666]
                                            hover:text-white
                                        "
                                    >
                                        <i className="fa-brands fa-twitter"></i>
                                    </a>
                                </li>
                            </ul>
                        </li>
                    </ul>

                    {/* COLUMN 2 */}
                    <ul className="list-none">
                        <li
                            className="
                                mb-2
                                text-[15px]
                                font-bold
                                leading-[1.9]
                                text-white

                                max-[768px]:text-sm
                            "
                        >
                            <Link
                                to="/stores"
                                className="text-white no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                Store system
                            </Link>
                        </li>

                        <li className="text-sm leading-[1.9] text-[#d7d7d7] max-[768px]:text-[13px]">
                            <Link
                                to="/stores"
                                className="text-[#d7d7d7] no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                View 85 stores
                            </Link>
                        </li>

                        <li className="text-sm leading-[1.9] text-[#d7d7d7] max-[768px]:text-[13px]">
                            <Link
                                to="/info/service-quality"
                                className="text-[#d7d7d7] no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                Service quality
                            </Link>
                        </li>

                        <li className="text-sm leading-[1.9] text-[#d7d7d7] max-[768px]:text-[13px]">
                            <Link
                                to="/info/warranty-return-policy"
                                className="text-[#d7d7d7] no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                Warranty and return policy
                            </Link>
                        </li>
                    </ul>

                    {/* COLUMN 3 */}
                    <ul className="list-none">
                        <li
                            className="
                                mb-2
                                text-[15px]
                                font-bold
                                leading-[1.9]
                                text-white

                                max-[768px]:text-sm
                            "
                        >
                            <Link
                                to="/info/customer-support"
                                className="text-white no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                Customer support
                            </Link>
                        </li>

                        <li className="text-sm leading-[1.9] text-[#d7d7d7] max-[768px]:text-[13px]">
                            <Link
                                to="/info/general-transaction-terms"
                                className="text-[#d7d7d7] no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                General transaction terms and conditions
                            </Link>
                        </li>

                        <li className="text-sm leading-[1.9] text-[#d7d7d7] max-[768px]:text-[13px]">
                            <Link
                                to="/info/delivery-policy"
                                className="text-[#d7d7d7] no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                Delivery policy
                            </Link>
                        </li>

                        <li className="text-sm leading-[1.9] text-[#d7d7d7] max-[768px]:text-[13px]">
                            <Link
                                to="/info/online-shopping-guide"
                                className="text-[#d7d7d7] no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                Online shopping guide
                            </Link>
                        </li>

                        <li className="text-sm leading-[1.9] text-[#d7d7d7] max-[768px]:text-[13px]">
                            <Link
                                to="/info/payment-guide"
                                className="text-[#d7d7d7] no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                Payment guide
                            </Link>
                        </li>
                    </ul>

                    {/* COLUMN 4 */}
                    <ul className="list-none">
                        <li
                            className="
                                mb-2
                                text-[15px]
                                font-bold
                                leading-[1.9]
                                text-white

                                max-[768px]:text-sm
                            "
                        >
                            <Link
                                to="/info/about-brand"
                                className="text-white no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                About the MIT Zone brand
                            </Link>
                        </li>

                        <li className="text-sm leading-[1.9] text-[#d7d7d7] max-[768px]:text-[13px]">
                            <Link
                                to="/info/vip-rewards"
                                className="text-[#d7d7d7] no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                Earn points / VIP gifts
                            </Link>
                        </li>

                        <li className="text-sm leading-[1.9] text-[#d7d7d7] max-[768px]:text-[13px]">
                            <Link
                                to="/info/about-mitzone"
                                className="text-[#d7d7d7] no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                About MITZone
                            </Link>
                        </li>

                        <li className="text-sm leading-[1.9] text-[#d7d7d7] max-[768px]:text-[13px]">
                            <Link
                                to="/info/corporate-sales"
                                className="text-[#d7d7d7] no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                Corporate sales
                            </Link>
                        </li>

                        <li className="text-sm leading-[1.9] text-[#d7d7d7] max-[768px]:text-[13px]">
                            <Link
                                to="/info/personal-data-policy"
                                className="text-[#d7d7d7] no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                Personal data processing policy
                            </Link>
                        </li>
                    </ul>

                    {/* COLUMN 5 */}
                    <ul className="list-none">
                        <li
                            className="
                                mb-2
                                text-[15px]
                                font-bold
                                leading-[1.9]
                                text-white

                                max-[768px]:text-sm
                            "
                        >
                            <Link
                                to="/info/topcare-warranty-center"
                                className="text-white no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                TopCare Warranty Center
                            </Link>
                        </li>

                        <li className="text-sm leading-[1.9] text-[#d7d7d7] max-[768px]:text-[13px]">
                            <Link
                                to="/info/about-topcare"
                                className="text-[#d7d7d7] no-underline transition duration-200 hover:text-[#1683f3]"
                            >
                                About TopCare
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* FOOTER BOTTOM */}
                <div
                    className="
                        mt-[42px]
                        border-t
                        border-[#2a2a2a]
                        pt-[26px]

                        flex
                        items-center
                        justify-between
                        gap-6

                        max-[768px]:flex-col
                        max-[768px]:items-start
                        max-[768px]:gap-5
                    "
                >
                    <div
                        className="
                            max-w-[760px]
                            text-[12px]
                            leading-[1.45]
                            text-[#6f6f6f]

                            max-[768px]:text-[11px]
                        "
                    >
                        <p>
                            © 2018. MIT Zone Joint Stock Company. Business Registration
                            Certificate: 0303217354 issued by Ho Chi Minh City Department
                            of Planning and Investment on 02/01/2007.
                        </p>

                        <p>
                            Address: 128 Tran Quang Khai, Tan Dinh Ward, Ho Chi Minh City.
                            Contact address: Lot T2-1.2, D1 Street, Tang Nhon Phu Ward,
                            Ho Chi Minh City. Phone: 028 38125960. Email: hotromdt@mitzone.com.
                        </p>
                    </div>

                    <div
                        className="
                            flex
                            shrink-0
                            items-center
                            gap-6

                            max-[768px]:gap-4
                        "
                    >
                        <img
                            src="https://cdnv2.tgdd.vn/webmwg/2024/tz/images/certify-bct.png"
                            alt="Registered with Ministry of Industry and Trade"
                            className="
                                h-[54px]
                                w-auto
                                object-contain

                                max-[768px]:h-[42px]
                            "
                        />

                        <img
                            src="https://images.dmca.com/Badges/_dmca_premi_badge_4.png?ID=4f44c8e7-b645-4ddb-8aec-c130d0598c85"
                            alt="DMCA Protected"
                            className="
                                h-[42px]
                                w-auto
                                object-contain

                                max-[768px]:h-[34px]
                            "
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
