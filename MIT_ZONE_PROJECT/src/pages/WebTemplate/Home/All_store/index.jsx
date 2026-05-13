import React, { useState } from "react";

const stores = [
    {
        name: "MIT Zone Ly Cong Uan",
        newAddress: "Nga 6 Pho Ly Cong Uan, Lao Cai Ward, Lao Cai Province, Vietnam",
        oldAddress: "Nga 6 Pho Ly Cong Uan, Kim Tan Ward, Lao Cai City, Lao Cai Province",
    },
    {
        name: "MIT Zone Nguyen Trung Truc",
        newAddress: "142A-142B Nguyen Trung Truc, Phu Quoc Special Zone, An Giang Province, Vietnam",
        oldAddress: "142A-142B Nguyen Trung Truc, Duong Dong Town, Phu Quoc District, Kien Giang Province",
    },
    {
        name: "MIT Zone Khai Quang",
        newAddress: "Nguyen Tat Thanh Street, Vinh Phuc Ward, Phu Tho Province, Vietnam",
        oldAddress: "Nguyen Tat Thanh Street, Khai Quang Ward, Vinh Yen City, Vinh Phuc Province",
    },
    {
        name: "MIT Zone Xuan Mai",
        newAddress: "No. 34, Group 2, Xuan Ha Area, Xuan Mai Commune, Hanoi City, Vietnam",
        oldAddress: "No. 34, Group 2, Xuan Ha Area, Xuan Mai Town, Chuong My District, Hanoi",
    },
    {
        name: "MIT Zone 286 Hai Ba Trung",
        newAddress: "No. 286 Hai Ba Trung Street, Phuc Yen Ward, Phu Tho Province, Vietnam",
        oldAddress: "No. 286 Hai Ba Trung Street, Hung Vuong Ward, Phuc Yen City, Vinh Phuc Province",
    },
    {
        name: "MIT Zone Luong Ngoc Quyen",
        newAddress: "No. 477 Luong Ngoc Quyen Street, Phan Dinh Phung Ward, Thai Nguyen Province, Vietnam",
        oldAddress: "No. 477 Luong Ngoc Quyen Street, Phan Dinh Phung Ward, Thai Nguyen City",
    },
    {
        name: "MIT Zone Nguyen Trai",
        newAddress: "238 Nguyen Trai, Dai Mo Ward, Hanoi City, Vietnam",
        oldAddress: "238 Nguyen Trai, Trung Van Ward, Nam Tu Liem District, Hanoi",
    },
    {
        name: "MIT Zone Xa Dan",
        newAddress: "No. 498 Xa Dan Street, Van Mieu - Quoc Tu Giam Ward, Hanoi City, Vietnam",
        oldAddress: "No. 498 Xa Dan Street, Nam Dong Ward, Dong Da District, Hanoi",
    },
    {
        name: "MIT Zone Le Loi Avenue",
        newAddress: "Le Loi Avenue, Hac Thanh Ward, Thanh Hoa Province, Vietnam",
        oldAddress: "Le Loi Avenue, Phu Son Ward, Thanh Hoa City, Thanh Hoa Province",
    },
    {
        name: "MIT Zone Yen Vien",
        newAddress: "53 - 55 Dang Phuc Thong, La Coi Hamlet, Phu Dong Commune, Hanoi City, Vietnam",
        oldAddress: "53 - 55 Dang Phuc Thong, La Coi Hamlet, Yen Vien Commune, Gia Lam District, Hanoi",
    },
    {
        name: "MIT Zone 7 Quang Trung",
        newAddress: "No. 7 Quang Trung Street, Thanh Vinh Ward, Nghe An Province, Vietnam",
        oldAddress: "No. 7 Quang Trung Street, Quang Trung Ward, Vinh City, Nghe An",
    },
    {
        name: "MIT Zone Nguyen Van Thoai",
        newAddress: "17A Nguyen Van Thoai, Chau Doc Ward, An Giang Province, Vietnam",
        oldAddress: "17A Nguyen Van Thoai, Chau Phu B Ward, Chau Doc City, An Giang Province",
    },
    {
        name: "MIT Zone 320 Tran Hung Dao",
        newAddress: "No. 320 Tran Hung Dao Street, Vo Cuong Ward, Bac Ninh Province, Vietnam",
        oldAddress: "No. 320 Tran Hung Dao Street, Dai Phuc Ward, Bac Ninh City, Bac Ninh Province",
    },
    {
        name: "MIT Zone 98 Dien Bien",
        newAddress: "98-98B-100 Dien Bien Street, Pho Hien Ward, Hung Yen Province, Vietnam",
        oldAddress: "98-98B-100 Dien Bien Street, Le Loi Ward, Hung Yen City, Hung Yen Province",
    },
    {
        name: "MIT Zone Ha Huy Tap",
        newAddress: "160 Ha Huy Tap, Block 1, Thanh Sen Ward, Ha Tinh Province, Vietnam",
        oldAddress: "Block 1, Ha Huy Tap Ward, Ha Tinh City, Ha Tinh Province",
    },
    {
        name: "MIT Zone Dien Bien",
        newAddress: "No. 59 Dien Bien Street, Group 15, Nam Dinh Ward, Ninh Binh Province, Vietnam",
        oldAddress: "No. 59 Dien Bien Street, Group 15, Cua Bac Ward, Nam Dinh City, Nam Dinh Province",
    },
    {
        name: "MIT Zone 170A Tran Hung Dao",
        newAddress: "170A Tran Hung Dao, Long Xuyen Ward, An Giang Province, Vietnam",
        oldAddress: "170A Tran Hung Dao, My Xuyen Ward, Long Xuyen City, An Giang",
    },
    {
        name: "MIT Zone 3/2 Vi Tan",
        newAddress: "No. 17, 3/2 Street, Vi Tan Ward, Can Tho City, Vietnam",
        oldAddress: "No. 17, 3/2 Street, Vi Thanh City, Hau Giang Province",
    },
    {
        name: "MIT Zone 3/2 Tan An",
        newAddress: "217 3/2 Street, Tan An Ward, Can Tho City, Vietnam",
        oldAddress: "217 3/2 Street, Hung Loi Ward, Ninh Kieu District, Can Tho City",
    },
    {
        name: "MIT Zone Hoa Binh",
        newAddress: "No. 08 Hoa Binh, Ninh Kieu Ward, Can Tho City, Vietnam",
        oldAddress: "No. 08 Hoa Binh, An Cu Ward, Ninh Kieu District, Can Tho City",
    },
    {
        name: "MIT Zone Cai Von",
        newAddress: "Group 21, Cluster 5, Binh Minh Ward, Vinh Long Province, Vietnam",
        oldAddress: "Group 21, Cluster 5, Cai Von Ward, Binh Minh Town, Vinh Long Province",
    },
    {
        name: "MIT Zone Da Nang",
        newAddress: "No. 282 Da Nang Street, Ngo Quyen Ward, Hai Phong City, Vietnam",
        oldAddress: "No. 282 Da Nang Street, Van My Ward, Ngo Quyen District, Hai Phong",
    },
    {
        name: "MIT Zone Le Thai To",
        newAddress: "210 Le Thai To, Long Chau Ward, Vinh Long Province, Vietnam",
        oldAddress: "210 Le Thai To, Ward 2, Vinh Long City, Vinh Long",
    },
    {
        name: "MIT Zone Cai Be",
        newAddress: "No. 212, Group 13, Quarter 3, Cai Be Commune, Dong Thap Province, Vietnam",
        oldAddress: "No. 212, Group 13, Quarter 3, Cai Be Town, Cai Be District, Tien Giang Province",
    },
    {
        name: "MIT Zone Cach Mang Thang Tam",
        newAddress: "583 Cach Mang Thang 8, Quarter 2, Tan Ninh Ward, Tay Ninh Province, Vietnam",
        oldAddress: "583 Cach Mang Thang 8, Quarter 2, Ward 3, Tay Ninh City, Tay Ninh",
    },
    {
        name: "MIT Zone Hoa Thanh",
        newAddress: "No. 14 Pham Hung, Long Hoa Ward, Tay Ninh Province, Vietnam",
        oldAddress: "No. 14 Pham Hung, Long Hoa Ward, Hoa Thanh, Tay Ninh",
    },
    {
        name: "MIT Zone Ha Long",
        newAddress: "No. 537 Ha Long, Bai Chay Ward, Quang Ninh Province, Vietnam",
        oldAddress: "No. 537 Ha Long, Bai Chay Ward, Ha Long City, Quang Ninh",
    },
    {
        name: "MIT Zone National Highway 22B",
        newAddress: "No. 421 National Highway 22B, Thanh Ha Quarter, Go Dau Ward, Tay Ninh Province, Vietnam",
        oldAddress: "No. 421 National Highway 22B, Thanh Ha Quarter, Go Dau Town, Go Dau District, Tay Ninh",
    },
    {
        name: "MIT Zone Trang Bang",
        newAddress: "No. 10, National Highway 22, Gia Huynh Quarter, Trang Bang Ward, Tay Ninh Province, Vietnam",
        oldAddress: "No. 10, National Highway 22, Gia Huynh Quarter, Trang Bang Town, Trang Bang Town, Tay Ninh Province",
    },
    {
        name: "MIT Zone Ap Bac",
        newAddress: "49/2 Ap Bac, Dao Thanh Ward, Dong Thap Province, Vietnam",
        oldAddress: "49/2 Ap Bac, Ward 5, My Tho City, Tien Giang",
    },
    {
        name: "MIT Zone Hau Nghia",
        newAddress: "No. 159-161, Road 825, Block 6, Area B, Hau Nghia Commune, Tay Ninh Province, Vietnam",
        oldAddress: "No. 159-161, Road 825, Block 6, Area B, Hau Nghia Town, Duc Hoa District, Long An Province",
    },
    {
        name: "MIT Zone Tran Phu",
        newAddress: "No. 209 Tran Phu Street, Cam Pha Ward, Quang Ninh Province, Vietnam",
        oldAddress: "No. 209 Tran Phu Street, Cam Tay Ward, Cam Pha City, Quang Ninh",
    },
    {
        name: "MIT Zone Dong Khoi",
        newAddress: "591B - 592B2 Dong Khoi Street, Phu Khuong Ward, Vinh Long Province, Vietnam",
        oldAddress: "591B - 592B2 Dong Khoi Street, Phu Khuong Ward, Ben Tre City, Ben Tre",
    },
    {
        name: "MIT Zone 874 National Highway 22",
        newAddress: "874 – 874A Phan Van Khai, Tan An Hoi Commune, Ho Chi Minh City, Vietnam",
        oldAddress: "874 – 874A Phan Van Khai, Cu Chi Town, Cu Chi District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone Provincial Road 10",
        newAddress: "Provincial Road 10, Duc Hoa Commune, Tay Ninh Province, Vietnam",
        oldAddress: "Provincial Road 10, Duc Hoa Ha Commune, Duc Hoa District, Long An",
    },
    {
        name: "MIT Zone Provincial Road 8",
        newAddress: "49 Provincial Road 8, Quarter 1, Tan An Hoi Commune, Ho Chi Minh City, Vietnam",
        oldAddress: "49 Provincial Road 8, Quarter 1, Cu Chi Town, Cu Chi District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone Do Tuong Phong",
        newAddress: "No. 179 Do Tuong Phong Street, Tam Vu Commune, Tay Ninh Province, Vietnam",
        oldAddress: "No. 179 Do Tuong Phong Street, Tam Vu Town, Chau Thanh District, Long An Province",
    },
    {
        name: "MIT Zone 15 Nguyen Huu Tho",
        newAddress: "No. 15 Nguyen Huu Tho, Quarter 3, Ben Luc Commune, Tay Ninh Province, Vietnam",
        oldAddress: "No. 15 Nguyen Huu Tho, Quarter 3, Ben Luc Town, Ben Luc District, Long An Province",
    },
    {
        name: "MIT Zone 271 National Highway 22",
        newAddress: "No. 271 Phan Van Khai, Cu Chi Commune, Ho Chi Minh City, Vietnam",
        oldAddress: "No. 271 Phan Van Khai, Tan Phu Trung Commune, Cu Chi District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone D7/23 Nguyen Thi Tu",
        newAddress: "D7/23, Hamlet 4, Nguyen Thi Tu, Tan Vinh Loc Commune, Ho Chi Minh City, Vietnam",
        oldAddress: "D7/23, Hamlet 4, Nguyen Thi Tu, Vinh Loc B Commune, Binh Chanh District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone 38 National Highway 13",
        newAddress: "No. 38 National Highway 13, Group 6, Quarter 2, Chon Thanh Ward, Dong Nai Province, Vietnam",
        oldAddress: "No. 38 National Highway 13, Group 6, Quarter 2, Hung Long Ward, Chon Thanh Town, Binh Phuoc Province",
    },
    {
        name: "MIT Zone 229 Nguyen Thi Tu",
        newAddress: "229 Nguyen Thi Tu, Binh Tan Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "229 Nguyen Thi Tu, Binh Hung Hoa B Ward, Binh Tan District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone Le Van Quoi",
        newAddress: "287A Quarter 1 Le Van Quoi, Binh Tri Dong Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "287A Quarter 1 Le Van Quoi, Binh Tri Dong Ward, Binh Tan District",
    },
    {
        name: "MIT Zone Le Trong Tan",
        newAddress: "451 Le Trong Tan, Tan Son Nhi Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "451 Le Trong Tan, Son Ky Ward, Tan Phu District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone Kinh Duong Vuong",
        newAddress: "473-475-477 Kinh Duong Vuong, Quarter 6, An Lac Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "473-475-477 Kinh Duong Vuong, Quarter 6, An Lac Ward, Binh Tan District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone National Highway 50",
        newAddress: "National Highway 50, Can Duoc Commune, Tay Ninh Province, Vietnam",
        oldAddress: "National Highway 50, Can Duoc Town, Can Duoc District, Long An Province",
    },
    {
        name: "MIT Zone Nguyen Son",
        newAddress: "171 Nguyen Son, Phu Thanh Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "171 Nguyen Son, Phu Thanh Ward, Tan Phu District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone 21A1 Tran Hung Dao",
        newAddress: "No. 21A1 Tran Hung Dao, Quarter 2, Ba Tri Commune, Vinh Long Province, Vietnam",
        oldAddress: "No. 21A1 Tran Hung Dao, Quarter 2, Ba Tri Town, Ba Tri District, Ben Tre Province",
    },
    {
        name: "MIT Zone Phan Huy Ich",
        newAddress: "No. 223-225 Phan Huy Ich, An Hoi Tay Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "No. 223-225 Phan Huy Ich, Ward 14, Go Vap District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone Au Co",
        newAddress: "670 Au Co, Bay Hien Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "670 Au Co, Ward 10, Tan Binh District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone 1044 Quang Trung",
        newAddress: "No. 1044 - 1046 Quang Trung, Thong Tay Hoi Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "No. 1044 - 1046 Quang Trung, Ward 8, Go Vap District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone Le Van Khuong",
        newAddress: "32/3 Le Van Khuong, Thoi An Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "32/3 Le Van Khuong, Thoi An Ward, District 12, Ho Chi Minh City",
    },
    {
        name: "MIT Zone 01 Hung Vuong",
        newAddress: "No. 1 Hung Vuong, Dong Ha Ward, Quang Tri Province, Vietnam",
        oldAddress: "No. 1 Hung Vuong, Ward 1, Dong Ha City, Quang Tri",
    },
    {
        name: "MIT Zone Nguyen Tri Phuong",
        newAddress: "458 Nguyen Tri Phuong, Vuon Lai Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "458 Nguyen Tri Phuong, Ward 09, District 10, Ho Chi Minh City",
    },
    {
        name: "MIT Zone Binh Duong Avenue",
        newAddress: "No. 77 Binh Duong Avenue, Thu Dau Mot Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "No. 77 Binh Duong Avenue, Phu Tho Ward, Thu Dau Mot City, Binh Duong Province",
    },
    {
        name: "MIT Zone Chanh Hung",
        newAddress: "328-328A Chanh Hung Street, Chanh Hung Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "328-328A Chanh Hung Street, Ward 5, District 8, Ho Chi Minh City",
    },
    {
        name: "MIT Zone Nguyen Oanh",
        newAddress: "No. 620-622-624-626-628 Nguyen Oanh, An Nhon Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "No. 620-622-624-626-628 Nguyen Oanh, Ward 6, Go Vap District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone 532 Tran Hung Dao",
        newAddress: "532 – 534 Tran Hung Dao, Cho Quan Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "532 – 534 Tran Hung Dao, Ward 02, District 5, Ho Chi Minh City",
    },
    {
        name: "MIT Zone Lai Thieu",
        newAddress: "171 DT745, Long Thoi Quarter, Lai Thieu Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "171 DT745, Long Thoi Quarter, Lai Thieu Ward, Thuan An City, Binh Duong Province",
    },
    {
        name: "MIT Zone Dien Bien Phu",
        newAddress: "191 Dien Bien Phu, Xuan Hoa Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "191 Dien Bien Phu, Ward 6, District 3, Ho Chi Minh City",
    },
    {
        name: "MIT Zone 313 Nguyen Hue",
        newAddress: "313 Nguyen Hue Street, Quarter III, Long Thuan Ward, Dong Thap Province, Vietnam",
        oldAddress: "313 Nguyen Hue Street, Quarter III, Ward 2, Go Cong Town, Tien Giang Province",
    },
    {
        name: "MIT Zone Khanh Hoi",
        newAddress: "163-165 Khanh Hoi, Vinh Hoi Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "163-165 Khanh Hoi, Ward 03, District 4, Ho Chi Minh City",
    },
    {
        name: "MIT Zone Nguyen Xi",
        newAddress: "125 Nguyen Xi, Binh Thanh Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "125 Nguyen Xi, Ward 26, Binh Thanh District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone 133 Xo Viet Nghe Tinh",
        newAddress: "133 Xo Viet Nghe Tinh, Gia Dinh Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "133 Xo Viet Nghe Tinh, Ward 17, Binh Thanh District, Ho Chi Minh City",
    },
    {
        name: "MIT Zone Nguyen Thi Thap",
        newAddress: "428 Nguyen Thi Thap, Tan Hung Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "428 Nguyen Thi Thap, Tan Quy Ward, District 7, Ho Chi Minh City",
    },
    {
        name: "MIT Zone An Phu",
        newAddress: "No. 63A/1, Quarter 1A, An Phu Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "No. 63A/1, Quarter 1A, An Phu Ward, Thuan An Town, Binh Duong",
    },
    {
        name: "MIT Zone National Highway 1K",
        newAddress: "32 Hoang Cam, Linh Xuan Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "32 Hoang Cam, Linh Xuan Ward, Thu Duc City, Ho Chi Minh City",
    },
    {
        name: "MIT Zone 237 Nguyen An Ninh",
        newAddress: "237 Nguyen An Ninh, Binh Minh 2 Quarter, Di An Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "237 Nguyen An Ninh, Binh Minh 2 Quarter, Di An Ward, Di An City, Binh Duong Province",
    },
    {
        name: "MIT Zone Nguyen Duy Trinh",
        newAddress: "374-376 Nguyen Duy Trinh, Binh Trung Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "374-376 Nguyen Duy Trinh, Binh Trung Dong Ward, Thu Duc City, Ho Chi Minh City",
    },
    {
        name: "MIT Zone 123 Lo M Uyen Hung",
        newAddress: "No. 123 Lo M, Uyen Hung Commercial Residential Area, Tan Uyen Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "No. 123 Lo M, Uyen Hung Commercial Residential Area, Uyen Hung Ward, Tan Uyen City, Binh Duong Province",
    },
    {
        name: "MIT Zone 633 Le Van Viet",
        newAddress: "633-633A-635 Le Van Viet, Cau Xay Hamlet, Tang Nhon Phu Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "633-633A-635 Le Van Viet, Cau Xay Hamlet, Tan Phu Ward, Thu Duc City, Ho Chi Minh City",
    },
    {
        name: "MIT Zone Pham Van Thuan",
        newAddress: "No. 1/1 Pham Van Thuan, Tam Hiep Ward, Dong Nai Province, Vietnam",
        oldAddress: "No. 1/1 Pham Van Thuan, Bien Hoa City, Dong Nai",
    },
    {
        name: "MIT Zone Truong Cong Dinh",
        newAddress: "290 Truong Cong Dinh, Tam Thang Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "290 Truong Cong Dinh, Ward 8, Vung Tau City, Ba Ria - Vung Tau",
    },
    {
        name: "MIT Zone Cach Mang Thang 8",
        newAddress: "267A Cach Mang Thang 8, Ba Ria Ward, Ho Chi Minh City, Vietnam",
        oldAddress: "267A Cach Mang Thang 8, Phuoc Hiep Ward, Ba Ria City, Ba Ria - Vung Tau",
    },
    {
        name: "MIT Zone 207 Hung Vuong",
        newAddress: "No. 207 Hung Vuong Street, Long Khanh Ward, Dong Nai Province, Vietnam",
        oldAddress: "No. 207 Hung Vuong Street, Xuan Hoa Ward, Long Khanh City, Dong Nai",
    },
    {
        name: "MIT Zone Nguyen Tat Thanh",
        newAddress: "05 Nguyen Tat Thanh, Pleiku Ward, Gia Lai Province, Vietnam",
        oldAddress: "05 Nguyen Tat Thanh, Hoa Lu Ward, Pleiku City, Gia Lai Province",
    },
    {
        name: "MIT Zone 351 Nguyen Huu Tho",
        newAddress: "351 Nguyen Huu Tho, Hoa Cuong Ward, Da Nang City, Vietnam",
        oldAddress: "351 Nguyen Huu Tho, Hoa Cuong Bac Ward, Hai Chau District, Da Nang City",
    },
    {
        name: "MIT Zone Le Duan",
        newAddress: "390 - 392 - 394 - 396 Le Duan Street, Ea Kao Ward, Dak Lak Province, Vietnam",
        oldAddress: "390 - 392 - 394 - 396 Le Duan Street, Eatam Ward, Buon Ma Thuot City, Dak Lak Province",
    },
    {
        name: "MIT Zone 80 Tran Hung Dao",
        newAddress: "80 Tran Hung Dao, Phan Thiet Ward, Lam Dong Province, Vietnam",
        oldAddress: "80 Tran Hung Dao, Phu Trinh Ward, Phan Thiet City, Binh Thuan",
    },
    {
        name: "MIT Zone Tran Phu",
        newAddress: "4/23-5/23 Tran Phu, Xuan Huong - Da Lat Ward, Lam Dong Province, Vietnam",
        oldAddress: "4/23-5/23 Tran Phu, Ward 4, Da Lat City, Lam Dong Province",
    },
    {
        name: "MIT Zone Thong Nhat",
        newAddress: "No. 312 - 312A Thong Nhat, Phan Rang Ward, Khanh Hoa Province, Vietnam",
        oldAddress: "No. 312 - 312A Thong Nhat, Phu Ha Ward, Phan Rang - Thap Cham City, Ninh Thuan Province",
    },
    {
        name: "MIT Zone 93 Ly Tu Trong",
        newAddress: "93 Ly Tu Trong, Dong Mon Hamlet, Dien Khanh Commune, Khanh Hoa Province, Vietnam",
        oldAddress: "93 Ly Tu Trong, Dong Mon Hamlet, Dien Khanh Town, Dien Khanh District, Khanh Hoa Province",
    },
    {
        name: "MIT Zone 564 Tran Hung Dao",
        newAddress: "564-566 Tran Hung Dao, Quy Nhon Ward, Gia Lai Province, Vietnam",
        oldAddress: "564-566 Tran Hung Dao, Thi Nai Ward, Quy Nhon City, Binh Dinh",
    },
    {
        name: "MIT Zone 03 Quang Trung",
        newAddress: "03 Quang Trung, Nha Trang Ward, Khanh Hoa Province, Vietnam",
        oldAddress: "03 Quang Trung, Van Thanh Ward, Nha Trang City, Khanh Hoa",
    },
];

const AllStore = () => {
    const [visibleCount, setVisibleCount] = useState(6);

    const handleShowMore = () => {
        setVisibleCount((prev) => prev + 6);
    };

    return (
        <section
            className="
                w-full
                min-h-screen
                bg-black
                p-[90px]

                max-[1024px]:px-[30px]
                max-[1024px]:py-[60px]

                max-[768px]:p-[15px]
            "
        >
            <div
                className="
                    mx-auto
                    max-w-[1200px]
                    rounded-[24px]
                    border
                    border-[#555]
                    bg-black
                    px-[90px]
                    py-10

                    max-[1024px]:px-10
                    max-[1024px]:py-[35px]

                    max-[768px]:rounded-[18px]
                    max-[768px]:px-5
                    max-[768px]:py-[30px]
                "
            >
                <div
                    className="
                        mb-10
                        flex
                        items-center
                        justify-center
                        gap-[35px]

                        max-[768px]:mb-[30px]
                        max-[768px]:flex-col
                        max-[768px]:gap-[18px]
                    "
                >
                    <h2
                        className="
                            text-[22px]
                            font-bold
                            text-white

                            max-[768px]:text-center
                            max-[768px]:text-xl
                        "
                    >
                        Available at 85 stores
                    </h2>
                </div>

                <div
                    className="
                        mb-[35px]
                        h-px
                        w-full
                        bg-[#555]

                        max-[768px]:mb-[30px]
                    "
                ></div>

                <div
                    className="
                        grid
                        grid-cols-2
                        gap-x-[70px]
                        gap-y-[42px]

                        max-[1024px]:gap-x-[45px]
                        max-[1024px]:gap-y-[38px]

                        max-[768px]:grid-cols-1
                        max-[768px]:gap-y-[35px]
                    "
                >
                    {stores.slice(0, visibleCount).map((store, index) => (
                        <div key={index} className="text-white">
                            <div
                                className="
                                    mb-[10px]
                                    flex
                                    items-center
                                    gap-[15px]

                                    max-[768px]:flex-wrap
                                    max-[768px]:gap-2
                                "
                            >
                                <h3 className="text-base font-medium text-[#f5f5f7]">
                                    {store.name}
                                </h3>

                                <a
                                    href="#"
                                    className="
                                        text-[15px]
                                        font-normal
                                        text-[#2997ff]
                                        no-underline
                                        hover:text-[#5eb0ff]
                                    "
                                >
                                    View directions
                                    <i className="fa-solid fa-chevron-right ml-1 text-xs"></i>
                                </a>
                            </div>

                            <p
                                className="
                                    mb-2
                                    text-[15px]
                                    leading-[1.5]
                                    text-[#f5f5f7]

                                    max-[768px]:text-sm
                                "
                            >
                                {store.newAddress}
                            </p>

                            <p
                                className="
                                    mb-[10px]
                                    text-[13px]
                                    leading-[1.5]
                                    text-[#a1a1a6]

                                    max-[768px]:text-xs
                                "
                            >
                                <span
                                    className="
                                        mr-[5px]
                                        inline-block
                                        rounded
                                        bg-[#e5e5e5]
                                        px-2
                                        py-px
                                        text-xs
                                        text-[#333]
                                    "
                                >
                                    Old
                                </span>
                                {store.oldAddress}
                            </p>

                            <p
                                className="
                                    flex
                                    items-center
                                    gap-2
                                    text-sm
                                    font-semibold
                                    text-[#f5f5f7]
                                "
                            >
                                <span
                                    className="
                                        inline-flex
                                        h-4
                                        min-w-[28px]
                                        items-center
                                        justify-center
                                        rounded-[3px]
                                        bg-[#f5f5f7]
                                        px-1
                                        text-[9px]
                                        font-bold
                                        text-[#111]
                                    "
                                >
                                    Pay
                                </span>
                                Apple Pay supported
                            </p>
                        </div>
                    ))}
                </div>

                {visibleCount < stores.length && (
                    <div className="mt-[45px] flex justify-center max-[768px]:mt-[35px]">
                        <button
                            onClick={handleShowMore}
                            className="
                                flex
                                h-[46px]
                                min-w-[190px]
                                cursor-pointer
                                items-center
                                justify-center
                                gap-2
                                rounded-full
                                border
                                border-[#555]
                                bg-transparent
                                px-[22px]
                                text-[15px]
                                font-medium
                                text-[#f5f5f7]
                                transition
                                duration-200
                                hover:border-[#2997ff]
                                hover:text-[#2997ff]

                                max-[768px]:h-11
                                max-[768px]:min-w-[170px]
                                max-[768px]:text-sm
                            "
                        >
                            Show more stores
                            <i className="fa-solid fa-chevron-down text-xs transition duration-200"></i>
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default AllStore;