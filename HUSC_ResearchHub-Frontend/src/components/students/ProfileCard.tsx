"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Profile = {
    maSV: string;
    khoa: string;
    khoaHoc: string;
    hoTen: string;
    gioiTinh: "Nam" | "Nữ" | "Khác";
    ngaySinh: string; // yyyy-mm-dd
    noiSinh: string;
    quocTich: string;
    danToc: string;
    sdt: string;
    email: string;
    avatarUrl: string; // path hoặc blob preview
};

const initialProfile: Profile = {
    maSV: "23T1020300",
    khoa: "Công nghệ thông tin",
    khoaHoc: "47",
    hoTen: "Nguyễn Ngọc Tố Linh",
    gioiTinh: "Nữ",
    ngaySinh: "2005-11-16",
    noiSinh: "Tỉnh Thừa Thiên Huế",
    quocTich: "Việt Nam",
    danToc: "Kinh",
    sdt: "0372456789",
    email: "hehe@gmail.com",
    avatarUrl: "/images/Avatar/avatar.jpg",
};

export default function ProfileCard() {
    const [profile, setProfile] = useState<Profile>(initialProfile);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState<Profile>(initialProfile);
    const [saving, setSaving] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    function startEdit() {
        setForm(profile);
        setEditing(true);
    }

    function cancelEdit() {
        setForm(profile);
        setEditing(false);
    }

    function onChange<K extends keyof Profile>(key: K, value: Profile[K]) {
        setForm((prev) => ({ ...prev, [key]: value }));
    }

    function formatDateVN(yyyy_mm_dd: string) {
        if (!yyyy_mm_dd) return "";
        const [y, m, d] = yyyy_mm_dd.split("-");
        return `${d}/${m}/${y}`;
    }

    async function save() {
        // Validate cơ bản
        if (!form.hoTen.trim()) return alert("Vui lòng nhập Họ và tên");
        if (!/^\S+@\S+\.\S+$/.test(form.email)) return alert("Email không hợp lệ");
        if (!/^[0-9]{9,11}$/.test(form.sdt)) return alert("Số điện thoại chỉ gồm 9-11 chữ số");

        try {
            setSaving(true);

            // Gọi API thật của bạn tại đây (ví dụ phương thức PUT/PATCH).
            // const res = await fetch("/api/profile", {
            //   method: "PUT",
            //   headers: { "Content-Type": "application/json" },
            //   body: JSON.stringify(form),
            // });
            // if (!res.ok) throw new Error("Cập nhật thất bại");

            // Demo: cập nhật local state
            setProfile(form);
            setEditing(false);
        } catch (e: any) {
            alert(e.message || "Có lỗi xảy ra khi lưu");
        } finally {
            setSaving(false);
        }
    }

    function triggerUpload() {
        fileInputRef.current?.click();
    }

    function onPickFile(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        onChange("avatarUrl", url);
        // Nếu cần upload server ngay tại đây, bạn có thể dùng FormData để POST lên /api/upload
    }

    const data = editing ? form : profile;

    return (
        <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-sm p-6 space-y-6">
            {/* Ảnh đại diện + tên */}
            <div className="flex flex-col items-center">
                <div className="relative h-28 w-28">
                    <Image
                        src={data.avatarUrl}
                        alt="Avatar"
                        fill
                        className="rounded-full object-cover border border-slate-300"
                    />
                </div>

                {editing ? (
                    <>
                        <button
                            type="button"
                            onClick={triggerUpload}
                            className="mt-3 text-xs rounded-md border border-slate-300 px-2 py-1 hover:bg-slate-50"
                        >
                            Đổi ảnh
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={onPickFile}
                        />
                    </>
                ) : null}

                <h1 className="mt-4 text-xl font-semibold text-slate-800">
                    {data.hoTen}
                </h1>
                <p className="text-sm text-slate-500">Sinh viên · Đại học Khoa học Huế</p>
            </div>

            {/* Bảng thông tin chi tiết */}
            <div className="divide-y divide-slate-200 text-sm">
                <InfoRow label="Mã sinh viên">
                    {editing ? (
                        <Input
                            value={data.maSV}
                            onChange={(v) => onChange("maSV", v)}
                            maxLength={20}
                        />
                    ) : (
                        <Value>{data.maSV}</Value>
                    )}
                </InfoRow>

                <InfoRow label="Khoa">
                    {editing ? (
                        <Input value={data.khoa} onChange={(v) => onChange("khoa", v)} />
                    ) : (
                        <Value>{data.khoa}</Value>
                    )}
                </InfoRow>

                <InfoRow label="Khoá">
                    {editing ? (
                        <Input
                            value={data.khoaHoc}
                            onChange={(v) => onChange("khoaHoc", v)}
                            maxLength={4}
                        />
                    ) : (
                        <Value>{data.khoaHoc}</Value>
                    )}
                </InfoRow>

                <InfoRow label="Họ và tên">
                    {editing ? (
                        <Input value={data.hoTen} onChange={(v) => onChange("hoTen", v)} />
                    ) : (
                        <Value>{data.hoTen}</Value>
                    )}
                </InfoRow>

                <InfoRow label="Giới tính">
                    {editing ? (
                        <Select
                            value={data.gioiTinh}
                            options={["Nam", "Nữ", "Khác"]}
                            onChange={(v) => onChange("gioiTinh", v as Profile["gioiTinh"])}
                        />
                    ) : (
                        <Value>{data.gioiTinh}</Value>
                    )}
                </InfoRow>

                <InfoRow label="Ngày sinh">
                    {editing ? (
                        <input
                            type="date"
                            value={data.ngaySinh}
                            onChange={(e) => onChange("ngaySinh", e.target.value)}
                            className="flex-1 rounded-md border border-slate-300 px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    ) : (
                        <Value>{formatDateVN(data.ngaySinh)}</Value>
                    )}
                </InfoRow>

                <InfoRow label="Nơi sinh">
                    {editing ? (
                        <Input
                            value={data.noiSinh}
                            onChange={(v) => onChange("noiSinh", v)}
                        />
                    ) : (
                        <Value>{data.noiSinh}</Value>
                    )}
                </InfoRow>

                <InfoRow label="Quốc tịch">
                    {editing ? (
                        <Input
                            value={data.quocTich}
                            onChange={(v) => onChange("quocTich", v)}
                        />
                    ) : (
                        <Value>{data.quocTich}</Value>
                    )}
                </InfoRow>

                <InfoRow label="Dân tộc">
                    {editing ? (
                        <Input
                            value={data.danToc}
                            onChange={(v) => onChange("danToc", v)}
                        />
                    ) : (
                        <Value>{data.danToc}</Value>
                    )}
                </InfoRow>

                <InfoRow label="Số điện thoại">
                    {editing ? (
                        <Input
                            value={data.sdt}
                            onChange={(v) => onChange("sdt", v.replace(/[^\d]/g, ""))}
                            inputMode="numeric"
                            maxLength={11}
                            placeholder="Chỉ nhập số"
                        />
                    ) : (
                        <Value>{data.sdt}</Value>
                    )}
                </InfoRow>

                <InfoRow label="Email">
                    {editing ? (
                        <Input
                            value={data.email}
                            onChange={(v) => onChange("email", v)}
                            type="email"
                        />
                    ) : (
                        <Value>{data.email}</Value>
                    )}
                </InfoRow>
            </div>

            {/* Nút hành động */}
            <div className="flex gap-3 pt-4">
                {editing ? (
                    <>
                        <button
                            onClick={cancelEdit}
                            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                            disabled={saving}
                        >
                            Hủy
                        </button>
                        <button
                            onClick={save}
                            className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
                            disabled={saving}
                        >
                            {saving ? "Đang lưu..." : "Lưu thay đổi"}
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={startEdit}
                            className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Cập nhật
                        </button>
                        <a
                            href="/change-password"
                            className="flex-1 text-center rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                        >
                            Đổi mật khẩu
                        </a>
                    </>
                )}
            </div>
        </div>
    );
}

function InfoRow({
                     label,
                     children,
                 }: {
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex py-2 items-center">
            <div className="w-40 font-medium text-slate-700">{label}:</div>
            <div className="flex-1 text-slate-900">{children}</div>
        </div>
    );
}

function Value({ children }: { children: React.ReactNode }) {
    return <span className="text-slate-900">{children}</span>;
}

function Input(props: {
    value: string;
    onChange: (v: string) => void;
    type?: string;
    inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
    maxLength?: number;
    placeholder?: string;
}) {
    const { value, onChange, type = "text", inputMode, maxLength, placeholder } =
        props;
    return (
        <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            inputMode={inputMode}
            maxLength={maxLength}
            placeholder={placeholder}
            className="w-full rounded-md border border-slate-300 px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500"
        />
    );
}

function Select({
                    value,
                    options,
                    onChange,
                }: {
    value: string;
    options: string[];
    onChange: (v: string) => void;
}) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full rounded-md border border-slate-300 px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
            {options.map((opt) => (
                <option key={opt} value={opt}>
                    {opt}
                </option>
            ))}
        </select>
    );
}
