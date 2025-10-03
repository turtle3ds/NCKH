import ContentFrame from "@/components/ui/content-frame";
import Link from "next/link";
type Topic = {
    id: number;
    title: string;
    date: string;
    teachers: string[];
    content: string;
    tag: number;
};

const MOCK: Topic[] = [
    {
        id: 1,
        title: "PHÂN TÍCH THÁCH THỨC VÀ CƠ HỘI KHI TÍCH HỢP CÔNG NGHỆ TRÍ TUỆ NHÂN TẠO (AI) VÀO DỊCH VỤ BÁN LẺ TRỰC TUYẾN",
        date: "23/09/2025",
        teachers: ["Bùi Thị Thanh Nga", "Nguyễn Hồng Sơn"],
        content: "Nghiên cứu này phân tích thách thức và cơ hội khi tích hợp AI vào dịch vụ bán lẻ trực tuyến tại Việt Nam. Dù AI toàn cầu phát triển mạnh, ứng dụng AI tại Việt Nam vẫn đối mặt nhiều rào cản. Thách thức chính gồm: vấn đề dữ liệu (chất lượng, tương thích hệ thống), bảo mật/quyền riêng tư; thiếu hụt nhân lực, khó khăn thay đổi văn hóa doanh nghiệp, quản lý kỳ vọng khách hàng; cùng chi phí đầu tư cao, hoàn vốn và khung pháp lý chưa hoàn thiện." ,
        tag:1
    },
    {
        id: 2,
        title: "PHÂN TÍCH ẢNH HƯỞNG CỦA TỤ BÙ ĐẾN TỔN THẤT CÔNG SUẤT TÁC DỤNG VÀ TỔN THẤT ĐIỆN ÁP LƯỚI PHÂN PHỐI ĐIỆN",
        date: "20/09/2025",
        teachers: ["Đặng Đăng Nhật"," Phan Thị Hồng Phượng"],
        content: "Trong quá trình vận hành lưới điện, do phụ tải luôn thay đổi và phát triển theo thời gian. Việc dịch chuyển tụ bù đến các vị trí tối ưu khi phụ tải thay đổi gây mất thời gian và tốn kém chi phí. Do đó, cần tính toán tìm vị trí và dung lượng bù thích hợp trong điều kiện phụ tải thay đổi nhằm giảm tổn thất công suất và cải thiện điện áp là việc có ý nghĩa lớn trong vận hành kinh tế lưới điện.",
        tag:2
    },
    {
        id: 3,
        title: "XÂY DỰNG CẢNH QUAN PHÁT TRIỂN BỀN VỮNG",
        date: "18/09/2025",
        teachers: ["Nguyễn Thị Rùa"],
        content: "Hiện nay, phát triển cảnh quan bền vững là mục tiêu chủ đạo trong ngành kiến trúc cảnh quan trên thế giới nói chung và ở Việt Nam trong tình hình biến đổi khí hậu toàn cầu đang diễn ra các năm gần đây. Ngành cảnh quan và kiến trúc cảnh quan đều có mục tiêu chung hướng đến sự phát triển bền vững lâu dài, bảo vệ môi trường sinh thái và bảo tồn sự đa dạng sinh học trong tự nhiên.",
        tag:3
    },
];

export default function DeTaiCuaToiPage() {

    return (
        <div className="max-w-full  mt-5 space-y-6 flex">
            <div className="justify-between items-center mx-auto w-[80%]">
                {MOCK.map((item) => (
                    <ContentFrame
                        key={item.id}
                        title={item.title}
                        teachers={item.teachers}
                        date={item.date}
                        content={item.content}
                        tag={item.tag}
                    />
                ))}
            </div>


        </div>
    );
}
