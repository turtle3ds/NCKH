"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { LogOut, UserCog, Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function UserMenu() {
  const router = useRouter();

  // mở/đóng dialog
  const [open, setOpen] = useState(false);

  // state form (cố định, không responsive)
  const [form, setForm] = useState({
    username: "23t10000000",
    fullname: "Philip Nguyen",
    dob: "",
    gender: "Nam",
    email: "23t10000000@husc.edu.vn",
    password: "",
  });

  const [showPwd, setShowPwd] = useState(false);

  const handleLogout = () => {
    // TODO: gọi API logout nếu có
    router.push("/");
  };

  const onChange =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: call API update profile
    // console.log("Payload:", form);
    setOpen(false);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            aria-label="Mở menu người dùng"
            className="flex items-center gap-3 rounded-full p-1 hover:bg-gray-50"
          >
            <Image
              src="/images/Avatar/Student.png"
              alt="avatar"
              width={40}
              height={40}
              className="rounded-full object-cover"
              priority
            />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          className="w-[240px] rounded-xl shadow-lg"
        >
          <DropdownMenuLabel className="text-sm">Xin chào, Admin 👋</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => setOpen(true)}
            className="cursor-pointer flex items-center gap-2"
          >
            <UserCog className="w-4 h-4 text-gray-600" />
            Quản lý tài khoản
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={handleLogout}
            className="cursor-pointer flex items-center gap-2 text-rose-600"
          >
            <LogOut className="w-4 h-4" />
            Thoát khỏi hệ thống
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Dialog thông tin tài khoản — bố cục cứng, không responsive */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[520px] rounded-2xl">
          <DialogHeader>
            <DialogTitle>Thông tin tài khoản</DialogTitle>
            <DialogDescription>
              Xem và chỉnh sửa thông tin cá nhân của bạn.
            </DialogDescription>
          </DialogHeader>

          <form className="space-y-4 mt-2" onSubmit={onSubmit}>
            {/* layout cứng bằng flex + gap, không grid responsive */}
            <div className="flex flex-col gap-3">
              <div>
                <Label className="mb-1 block">Mã đăng nhập</Label>
                <Input value={form.username} disabled />
              </div>

              <div>
                <Label className="mb-1 block">Họ và tên</Label>
                <Input value={form.fullname} disabled />
              </div>

              <div>
                <Label className="mb-1 block">Ngày sinh</Label>
                <Input type="date" value={form.dob} onChange={onChange("dob")} />
              </div>

              <div>
                <Label className="mb-1 block">Giới tính</Label>
                <Input value={form.gender} disabled />
              </div>

              <div>
                <Label className="mb-1 block">Email</Label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={onChange("email")}
                />
              </div>

              <div className="relative">
                <Label className="mb-1 block">Mật khẩu</Label>
                <Input
                  type={showPwd ? "text" : "password"}
                  value={form.password}
                  onChange={onChange("password")}
                  placeholder="**********"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-2 top-[20px] h-8 w-8 grid place-items-center rounded-md hover:bg-gray-100"
                  aria-label={showPwd ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Hủy
              </Button>
              <Button type="submit">Lưu thay đổi</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
