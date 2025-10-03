"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Notification from "@/components/ui/notification";

type Noti = {
    id: number;
    title: string;
    content: string;
    publishDatetime: string;
};

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export default function ThongBao() {
    const [data, setData] = useState<Noti[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const ac = new AbortController();

        (async () => {
            try {
                const res = await fetch(`${API_BASE}/api/announcements`, {
                    cache: "no-store",
                    signal: ac.signal,
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const json: Noti[] = await res.json();
                setData(Array.isArray(json) ? json : []);
            } catch (e: unknown) {
                if (!(e instanceof DOMException && e.name === "AbortError")) {
                    setError(e instanceof Error ? e.message : "Failed to fetch");
                }
            } finally {
                setLoading(false);
            }
        })();

        return () => ac.abort();
    }, []);

    if (loading) return <div className="text-gray-500">Đang tải…</div>;
    if (error) return <div className="text-red-600">Lỗi: {error}</div>;

    return (
        <div className="max-w-5xl mx-auto mt-5 space-y-6">
            {data.map((item) => {
                const preview =
                    (item.content ?? "").length > 100
                        ? item.content.slice(0, 100) + "…"
                        : item.content ?? "";

                return (
                    <Notification
                        key={item.id}
                        title={
                            <Link
                                href={`/announcements/${item.id}`}
                                className="text-blue-600 hover:underline"
                            >
                                {item.title}
                            </Link>
                        }
                        date={new Date(item.publishDatetime).toLocaleString("vi-VN")}
                        content={item.content}
                    />
                );
            })}
        </div>
    );
}
