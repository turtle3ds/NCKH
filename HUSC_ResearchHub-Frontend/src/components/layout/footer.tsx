import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="footer-color shadow-inner">
            <div className="container mx-auto py-7 flex flex-row items-center justify-between">
                {/* Logo */}
                <Link
                    href="/"
                    aria-label="Homepage"
                    className="flex items-center justify-center"
                >
                    <Image
                        src="/images/logo.png"
                        alt="Logo"
                        width={48}
                        height={48}
                        priority
                        className="bg-white rounded-full shadow"
                    />
                </Link>

                {/* Tên và mô tả */}
                <div className="flex flex-col ml-3 text-center">
                    <p className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent font-bold text-lg">
                        HUSC ResearchHub
                    </p>
                    <p className="text-xs text-white">
                        Hệ thống quản lý đăng ký đề tài Nghiên cứu khoa học - Trường Đại học
                        Khoa học, Đại học Huế
                    </p>
                </div>

                {/* Bản quyền */}
                <p className="text-xs text-white m-0">&copy; 2025 CIPHER TEAM.</p>
            </div>
        </footer>
    );
}
