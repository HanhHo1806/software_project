import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchCategories } from "../../../../store/productsSlice";

const ListCategory = () => {
    const dispatch = useDispatch();
    const categories = useSelector((state) => state.products.categories);
    const [activeCategoryId, setActiveCategoryId] = useState(null);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    const routeMap = {
        "iPhone": "/iphone",
        "Mac": "/mac",
        "iPad": "/ipad",
        "Apple Watch": "/watch",
        "Tai nghe, Loa": "/headphones",
        "Phụ kiện": "/accessories",
    };

    const imageMap = {
        "iPhone": "https://cdnv2.tgdd.vn/webmwg/2024/tz/images/desktop/IP_Desk_25.png",
        "Mac": "https://cdnv2.tgdd.vn/webmwg/2024/tz/images/desktop/Mac_Desk_25.png",
        "iPad": "https://cdnv2.tgdd.vn/webmwg/2024/tz/images/desktop/Ipad_Desk_25.png",
        "Apple Watch": "https://cdnv2.tgdd.vn/webmwg/2024/tz/images/desktop/Watch_Desk.png",
        "Tai nghe, Loa": "https://cdnv2.tgdd.vn/webmwg/2024/tz/images/desktop/Speaker_Desk_25.png",
        "Phụ kiện": "https://cdnv2.tgdd.vn/webmwg/2024/tz/images/desktop/Phukien_Desk_25.png",
    };

    const filteredCategories = categories.filter((category) => routeMap[category.name]);

    return (
        <section className="w-full bg-[#3e3e3f] px-5 py-[60px] max-[768px]:px-4 max-[768px]:py-10">
            <div className="mx-auto flex w-full max-w-[1350px] justify-center gap-7 max-[1200px]:max-w-[820px] max-[1200px]:flex-wrap max-[768px]:gap-[18px]">
                {filteredCategories.map((category) => (
                    <Link
                        key={category.id}
                        to={routeMap[category.name]}
                        onClick={() => setActiveCategoryId(category.id)}
                        className={`category-card flex h-[260px] w-[180px] cursor-pointer flex-col items-center justify-center rounded-[14px] bg-[#2f2f2f] px-[18px] py-6 text-white no-underline transition duration-300 ease-in-out hover:-translate-y-2 hover:bg-[#383838] hover:shadow-[0_18px_35px_rgba(0,0,0,0.28)] max-[1200px]:w-[200px] max-[768px]:h-[230px] max-[768px]:w-[48%] max-[480px]:h-[210px] max-[480px]:px-3 max-[480px]:py-5 ${activeCategoryId === category.id ? "bg-[#404040] shadow-[0_18px_35px_rgba(0,0,0,0.32)]" : ""}`}
                    >
                        <div className="mb-[18px] flex h-[150px] w-full items-center justify-center text-center max-[768px]:mb-4 max-[768px]:h-[130px] max-[480px]:h-[115px]">
                            <img
                                src={imageMap[category.name]}
                                alt={category.name}
                                className="block max-h-[135px] max-w-[145px] object-contain max-[768px]:max-h-[120px] max-[768px]:max-w-[125px] max-[480px]:max-h-[105px] max-[480px]:max-w-[110px]"
                            />
                        </div>

                        <h3 className="text-center text-[17px] font-bold leading-[1.3] text-white max-[768px]:text-base max-[480px]:text-[15px]">
                            {category.name}
                        </h3>
                    </Link>
                ))}

                {filteredCategories.length === 0 && (
                    <p className="text-white/70">No categories available</p>
                )}

            </div>
        </section>
    )
}

export default ListCategory