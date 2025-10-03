import React from "react";

const Hero: React.FC = () => {
    return (
        <section className="relative bg-[#0b57a8] overflow-hidden h-[1000px] flex items-center">
            <div className="container mx-auto px-6 py-20 relative z-10">
                <div className="flex flex-col items-center text-center text-white">
                    {/* Tagline */}
                    <div className="inline-block bg-white text-[#0b57a8] px-6 py-2 rounded-full mb-4 font-semibold">
                        Chào mừng bạn đến với
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
                        Hệ thống đăng ký<br /> đề tài NCKH
                    </h1>

                    {/* Description */}
                    <p className="max-w-2xl mb-8 text-base md:text-lg">
                        Tại đây, sinh viên có thể xem thông báo mới nhất, cập nhật thông tin cá nhân
                        và đăng ký đề tài nghiên cứu phù hợp.
                    </p>

                    {/* Button */}
                    <a
                        href="#"
                        className="inline-block bg-white text-[#0b57a8] px-6 py-3 rounded-md font-semibold shadow-md hover:bg-gray-200 transition"
                    >
                        Tham gia ngay
                    </a>
                </div>
            </div>

            {/* Dots bottom-right */}
            <div className="absolute right-8 bottom-8 flex gap-2">
                <span className="w-2 h-2 rounded-full bg-white/60 block"></span>
                <span className="w-2 h-2 rounded-full bg-white/60 block"></span>
                <span className="w-2 h-2 rounded-full bg-white/60 block"></span>
                <span className="w-2 h-2 rounded-full bg-white/60 block"></span>
            </div>

        </section>
    );
};

export default Hero;
