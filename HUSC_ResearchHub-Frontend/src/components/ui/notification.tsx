import React from "react";
import { Card } from "./card";

interface NotificationProps {
    title: React.ReactNode;
    date: string;
    content: string;
    actions?: React.ReactNode;
}

const Notification: React.FC<NotificationProps> = ({title, date, content, actions }) => {
    return (
        <Card className="p-6 mb-6 max-h-[200px]">
            {/* Header */}
            <div className="">
                <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-[#0b57a8] line-clamp-2">{title}</h2>

                </div>

                <div className="flex items-center justify-between mt-1 border-b pt-1 ">
                    <p className="italic text-gray-700">{date}</p>
                    {actions && <div className="flex gap-2">{actions}</div>}
                </div>
            </div>




            {/* Nội dung */}
            <p className=" mt-0.5 text-sm text-gray-800 leading-snug line-clamp-2 break-word">
                {content}
            </p>

        </Card>
    );
};

export default Notification;
