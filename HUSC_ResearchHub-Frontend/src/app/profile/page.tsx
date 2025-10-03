"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
const ID = 1; // demo: luôn lấy user id=1

type Profile = {
    maSV: string;
    hoTen: string;
    gioiTinh: "Nam" | "Nữ";
    ngaySinh: string;
    noiSinh: string;
    quocTich: string;
    danToc: string;
    sdt: string;
    email: string;
    khoa: string;
    khoaHoc: string;
    avatarUrl: string;
};

type ApiUserProfileDTO = {
    id: number;
    idUser: string | null;
    fullName: string | null;
    dateBorn: string | null;
    placeOfBirth: string | null;
    sex: "Nữ" | "Nam" | null;
    email: string | null;
    phoneNumber: string | null;
    faculty: string | null;
    course: string | null;
    nationality: string | null;
    ethnicity: string | null;
};

export default function ProfilePage() {
    const [profile, setProfile] = useState<Profile | null>(null);
    const [form, setForm] = useState<Profile | null>(null);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    // Map API → FE
    function fromApi(api: ApiUserProfileDTO): Profile {
        return {
            maSV: api.idUser ?? "",
            hoTen: api.fullName ?? "",
            gioiTinh: (api.sex ?? "Nam") as "Nam" | "Nữ",
            ngaySinh: api.dateBorn ?? "",
            noiSinh: api.placeOfBirth ?? "",
            quocTich: api.nationality ?? "",
            danToc: api.ethnicity ?? "",
            sdt: api.phoneNumber ?? "",
            email: api.email ?? "",
            khoa: api.faculty ?? "",
            khoaHoc: api.course ?? "",
            avatarUrl: "/images/Avatar/avatar.jpg",
        };
    }

    // Map FE → body PATCH
    function toApiBody(p: Profile) {
        return {
            fullName: p.hoTen,
            email: p.email,
            phoneNumber: p.sdt,
            sex: p.gioiTinh,
            dateBorn: p.ngaySinh,
            placeOfBirth: p.noiSinh,
            faculty: p.khoa,
            course: p.khoaHoc,
            nationality: p.quocTich,
            ethnicity: p.danToc,
        };
    }

    // GET profile id=1
    useEffect(() => {
        (async () => {
            try {
                setError(null);
                const res = await fetch(`${API_BASE}/api/profile/${ID}`, { cache: "no-store" });
                if (!res.ok) {
                    const text = await res.text();
                    throw new Error(`GET /api/profile/${ID} → ${res.status}\n${text}`);
                }
                const api: ApiUserProfileDTO = await res.json();
                const fe = fromApi(api);
                setProfile(fe);
                setForm(fe);
            } catch (e: unknown) {
                if (!(e instanceof DOMException && e.name === "AbortError")) {
                    setError(e instanceof Error ? e.message : "Failed to fetch");
                }
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    async function save() {
        if (!form) return;
        if (!form.hoTen.trim()) return alert("Vui lòng nhập Họ và tên");

        try {
            setSaving(true);
            const res = await fetch(`${API_BASE}/api/profile/${ID}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(toApiBody(form)),
            });
            if (!res.ok) {
                const text = await res.text();
                throw new Error(`PATCH /api/profile/${ID} → ${res.status}\n${text}`);
            }
            const api: ApiUserProfileDTO = await res.json();
            const fe = fromApi(api);
            setProfile(fe);
            setForm(fe);
            setEditing(false);
        } catch (e: unknown) {
            if (!(e instanceof DOMException && e.name === "AbortError")) {
                setError(e instanceof Error ? e.message : "Failed to fetch");
            }
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <div className="p-6">Đang tải...</div>;
    if (error) return <div className="p-6 text-red-600 whitespace-pre-wrap">{error}</div>;
    if (!form) return <div className="p-6">Không có dữ liệu</div>;

    const data = editing ? form : profile!;

    return (
        <div className="flex justify-center items-start p-6">
            <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-sm p-6 space-y-6">
                {/* Avatar */}
                <div className="flex flex-col items-center">
                    <div className="relative h-28 w-28">
                        <Image
                            src={data.avatarUrl}
                            alt="Avatar"
                            fill
                            className="rounded-full object-cover border border-slate-300"
                        />
                    </div>
                    <h1 className="mt-4 text-xl font-semibold text-slate-800">{data.hoTen}</h1>
                    <p className="text-sm text-slate-500">Sinh viên · Đại học Khoa học Huế</p>
                </div>

                {/* Info */}
                <div className="divide-y divide-slate-200 text-sm">
                    <InfoRow label="Mã sinh viên">
                        {editing ? <Input value={data.maSV} onChange={v => setForm({ ...form!, maSV: v })} /> : <Value>{data.maSV}</Value>}
                    </InfoRow>

                    <InfoRow label="Họ và tên">
                        {editing ? <Input value={data.hoTen} onChange={v => setForm({ ...form!, hoTen: v })} /> : <Value>{data.hoTen}</Value>}
                    </InfoRow>

                    <InfoRow label="Giới tính">
                        {editing ? (
                            <Select
                                value={data.gioiTinh}
                                options={["Nam", "Nữ"]}
                                onChange={v => setForm({ ...form!, gioiTinh: v as "Nam" | "Nữ" })}
                            />
                        ) : (
                            <Value>{data.gioiTinh}</Value>
                        )}
                    </InfoRow>

                    <InfoRow label="Email">
                        {editing ? <Input value={data.email} onChange={v => setForm({ ...form!, email: v })} /> : <Value>{data.email}</Value>}
                    </InfoRow>

                    <InfoRow label="Số điện thoại">
                        {editing ? <Input value={data.sdt} onChange={v => setForm({ ...form!, sdt: v })} /> : <Value>{data.sdt}</Value>}
                    </InfoRow>
                    {/* === Ngày sinh === */}
                    <InfoRow label="Ngày sinh">
                        {editing ? (
                            <input
                                type="date"
                                value={data.ngaySinh}
                                onChange={e => setForm({ ...form!, ngaySinh: e.target.value })}
                                className="w-full rounded-md border border-slate-300 px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        ) : (
                            <Value>
                                {data.ngaySinh
                                    ? (() => { const [y,m,d] = data.ngaySinh.split("-"); return `${d}/${m}/${y}`; })()
                                    : ""}
                            </Value>
                        )}
                    </InfoRow>

                    {/* === Nơi sinh === */}
                    <InfoRow label="Nơi sinh">
                        {editing ? (
                            <Input value={data.noiSinh} onChange={v => setForm({ ...form!, noiSinh: v })} />
                        ) : (
                            <Value>{data.noiSinh}</Value>
                        )}
                    </InfoRow>

                    {/* === Khoa (faculty) === */}
                    <InfoRow label="Khoa">
                        {editing ? (
                            <Input value={data.khoa} onChange={v => setForm({ ...form!, khoa: v })} />
                        ) : (
                            <Value>{data.khoa}</Value>
                        )}
                    </InfoRow>

                    {/* === Khoá (course) === */}
                    <InfoRow label="Khoá">
                        {editing ? (
                            <Input value={data.khoaHoc} onChange={v => setForm({ ...form!, khoaHoc: v })} />
                        ) : (
                            <Value>{data.khoaHoc}</Value>
                        )}
                    </InfoRow>

                    {/* === Quốc tịch === */}
                    <InfoRow label="Quốc tịch">
                        {editing ? (
                            <Input value={data.quocTich} onChange={v => setForm({ ...form!, quocTich: v })} />
                        ) : (
                            <Value>{data.quocTich}</Value>
                        )}
                    </InfoRow>

                    {/* === Dân tộc === */}
                    <InfoRow label="Dân tộc">
                        {editing ? (
                            <Input value={data.danToc} onChange={v => setForm({ ...form!, danToc: v })} />
                        ) : (
                            <Value>{data.danToc}</Value>
                        )}
                    </InfoRow>

                    {/* Bạn có thể thêm các InfoRow khác như Khoa, Khoá, Ngày sinh, Nơi sinh... */}
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4">
                    {editing ? (
                        <>
                            <button
                                onClick={() => setEditing(false)}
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
                        <button
                            onClick={() => setEditing(true)}
                            className="w-full rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Cập nhật
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

/* ==== Helper Components ==== */
function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="flex py-2 items-center">
            <div className="w-40 font-medium text-slate-700">{label}:</div>
            <div className="flex-1">{children}</div>
        </div>
    );
}
function Value({ children }: { children: React.ReactNode }) {
    return <span className="text-slate-900">{children}</span>;
}
function Input({ value, onChange }: { value: string; onChange: (v: string) => void }) {
    return (
        <input
            type="text"
            value={value}
            onChange={e => onChange(e.target.value)}
            className="w-full rounded-md border border-slate-300 px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500"
        />
    );
}
function Select({ value, options, onChange }: { value: string; options: string[]; onChange: (v: string) => void }) {
    return (
        <select
            value={value}
            onChange={e => onChange(e.target.value)}
            className="w-full rounded-md border border-slate-300 px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
            {options.map(opt => (
                <option key={opt}>{opt}</option>
            ))}
        </select>
    );
}
