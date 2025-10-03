import { notFound } from "next/navigation";

type Noti = {
    id: number;
    title: string;
    content: string;
    publishDatetime: string
};

const API = process.env.NEXT_PUBLIC_API_URL
    ? `${process.env.NEXT_PUBLIC_API_URL}/api`
    : "http://localhost:3000/api"; // proxy A

async function fetchAnnouncement(id: string): Promise<Noti | null> {
    const res = await fetch(`${API}/announcements/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
}

export default async function ThongBaoDetail({params,}: {
    params: Promise<{ id: string }>;   //
}) {
    const { id } = await params;

    const announcement = await fetchAnnouncement(id);
    if (!announcement) return notFound();

    return (
        <div className="max-w-3xl mx-auto mt-10 space-y-4">
            <h1 className="text-2xl font-bold text-blue-500">{announcement.title}</h1>
            <div className="text-gray-500 text-sm">
                {new Date(announcement.publishDatetime).toLocaleString("vi-VN")}
            </div>
            <p className="text-sm leading-relaxed whitespace-pre-line">
                {announcement.content}
            </p>
        </div>
    );
}
