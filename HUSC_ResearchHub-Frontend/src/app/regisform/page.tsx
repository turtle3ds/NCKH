"use client";

import React, { useState } from "react";

const TopicRegisterForm: React.FC = () => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        code: "",
        student: "",
        date: "",
        file: null as File | null,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, file: e.target.files ? e.target.files[0] : null });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Data:", formData);
        // 🚀 Gửi formData qua API Spring Boot (multipart/form-data nếu có file)
    };

    return (
        <div className="mt-5 min-h-screen flex items-center justify-center ">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-2xl space-y-6"
            >
                <h2 className="text-2xl font-bold text-center text-[#0b57a8] mb-4">
                    Đăng kí đề tài nghiên cứu
                </h2>

                {/* Tên đề tài */}
                <div>
                    <label className="block text-gray-700 mb-1">Tên đề tài</label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Nhập tên đề tài"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0b57a8]"
                        required
                    />
                </div>

                {/* Mô tả ngắn */}
                <div>
                    <label className="block text-gray-700 mb-1">Mô tả ngắn</label>
                    <textarea
                        name="description"
                        placeholder="Nhập mô tả đề tài..."
                        value={formData.description}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0b57a8]"
                    />
                </div>

                {/* Giáo viên hướng dẫn */}
                <div>
                    <label className="block text-gray-700 mb-1">Mã sinh viên</label>
                    <input
                        type="text"
                        name="code"
                        placeholder="Mã SV"
                        value={formData.code}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0b57a8]"
                    />
                </div>

                {/* Sinh viên đăng kí */}
                <div>
                    <label className="block text-gray-700 mb-1">Sinh viên thực hiện</label>
                    <input
                        type="text"
                        name="student"
                        placeholder="Họ và tên SV"
                        value={formData.student}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0b57a8]"
                    />
                </div>

                {/* Ngày đăng kí */}
                <div>
                    <label className="block text-gray-700 mb-1">Ngày đăng kí</label>
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0b57a8]"
                    />
                </div>

                {/* Upload file mô tả */}
                <div>
                    <label className="block text-gray-700 mb-1">File mô tả (PDF, DOCX)</label>
                    <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="w-full px-4 py-2 border rounded-lg bg-gray-50"
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-[#0b57a8] text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-800 transition"
                >
                    Gửi đăng kí
                </button>
            </form>
        </div>
    );
};

export default TopicRegisterForm;
