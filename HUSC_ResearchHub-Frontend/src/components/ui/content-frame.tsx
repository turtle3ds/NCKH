import React from "react";
import { Card } from "./card";
import { Separator } from "./separator";

interface ContentFrameProps {
    title: string;
    date: string;
    teachers: string[];
    content: string;
    tag: number;
    actions?: React.ReactNode;
}
const getTag = (tag: number) => {
    switch (tag) {
        case 1:
            return { text: "Đang chờ duyệt", color: "bg-yellow-100 text-yellow-800" };
        case 2:
            return { text: "Đang tiến hành", color: "bg-blue-100 text-blue-800" };
        case 3:
            return { text: "Đã hoàn thành", color: "bg-green-100 text-green-800" };
        default:
            return {};
    }
};
const ContentFrame: React.FC<ContentFrameProps> = ({title, date, teachers, content, tag, actions }) => {
    return (
        <Card className="p-4 mb-5 h-[190px]">
            {/* Header */}
            <div className="">
                {/* Dòng 1: Title bên trái, Date bên phải */}
                <div className="flex items-start justify-between">
                    {/* Bên trái: title */}
                    <h2 className="text-sm font-semibold text-[#0b57a8] line-clamp-2 pr-3">
                        {title}
                    </h2>

                    {/* Bên phải: date + tag */}
                    <div className="flex flex-col items-end w-[200px]">
                        <p className="italic text-gray-700 text-sm">{date}</p>
                        <span  className={`mt-1 text-[0.5rem] font-medium px-2 py-0.5 rounded ${getTag(tag).color}`}>
                          {getTag(tag).text}
                        </span>
                    </div>
                </div>

                {/* Dòng 2: Teachers bên trái, Actions bên phải */}
                <div className="flex items-center justify-between mt-1 border-b pt-1 ">
                    {teachers && (
                        <p className="text-sm text-gray-600 line-clamp-1">{teachers.join(" , ")} </p>
                    )}
                    {actions && <div className="flex gap-2">{actions}</div>}
                </div>
            </div>




            {/* Nội dung */}
            <p className="text-gray-800 leading-relaxed line-clamp-3 text-xs">{content}</p>
        </Card>
    );
};

export default ContentFrame;
