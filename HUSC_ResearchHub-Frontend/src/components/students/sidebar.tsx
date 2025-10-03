"use client";
import { Bell, BookOpen, Icon, LayoutDashboard, MessageSquare, User, School } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function StudentSidebar() {
  const pathname = usePathname();
  const NAV = [
    { href: "/profile", label: "Thông tin cá nhân", icon: MessageSquare },
    { href: "/detaicuatoi/formdangky", label: "Đăng ký đề tài", icon: MessageSquare },
    { href: "/messages", label: "Tin nhắn", icon: MessageSquare },
    { href: "/thongbao", label: "Thông báo", icon: Bell  },
  ];

  return (
    <aside className="w-[240px] h-full mt-5 rounded-r-2xl border-r border-gray-200 bg-white shadow-lg">
      <div className="h-16 flex items-center px-5 border-b">
        <span className="text-lg font-semibold text-[#0b57a8]">
          Sinh Viên
        </span>
      </div>
      <nav className="p-3 space-y-1">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
                active
                  ? "bg-[#0b57a8]/10 text-[#0b57a8] font-medium"
                  : "hover:bg-gray-100"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
