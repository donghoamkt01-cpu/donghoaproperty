"use client";
import Button from "@/components/ui/Button";
import { useState } from "react";

export default function FormContact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    agree: false,
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
    agree: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === "checkbox";
    const checked = isCheckbox ? (e.target as HTMLInputElement).checked : false;

    setFormData((prev) => ({
      ...prev,
      [name]: isCheckbox ? checked : value,
    }));

    // Clear error when user types
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let isValid = true;
    const newErrors = { name: "", email: "", message: "", agree: "" };

    if (!formData.name.trim()) {
      newErrors.name = "Vui lòng nhập tên của bạn.";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Vui lòng nhập email của bạn.";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email không hợp lệ.";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Vui lòng nhập lời nhắn.";
      isValid = false;
    }

    if (!formData.agree) {
      newErrors.agree = "Bạn cần đồng ý với điều khoản.";
      isValid = false;
    }

    setErrors(newErrors);

    if (isValid) {
      // Process submission
      alert("Cảm ơn bạn! Yêu cầu đã được gửi.");
      setFormData({ name: "", email: "", message: "", agree: false });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
      {/* Input for Name */}
      <div className="flex flex-col gap-2 relative">
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder=" "
          className={`peer w-full border-b py-3 text-[16px] sm:text-[18px] focus:outline-none transition-colors bg-transparent z-10 ${
            errors.name ? "border-red-500" : "border-gray-200 focus:border-primary-500"
          }`}
        />
        <label
          htmlFor="name"
          className="absolute left-0 top-3 text-[16px] sm:text-[18px] transition-all duration-300 peer-focus:-top-4 peer-focus:text-[14px] peer-focus:text-gray-500 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[14px] peer-[:not(:placeholder-shown)]:text-gray-500 z-0"
        >
          Tên
        </label>
        {errors.name && <span className="text-red-500 text-[14px]">{errors.name}</span>}
      </div>

      {/* Input for Email */}
      <div className="flex flex-col gap-2 relative">
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder=" "
          className={`peer w-full border-b py-3 text-[16px] sm:text-[18px] focus:outline-none transition-colors bg-transparent z-10 ${
            errors.email ? "border-red-500" : "border-gray-200 focus:border-primary-500"
          }`}
        />
        <label
          htmlFor="email"
          className="absolute left-0 top-3 text-[16px] sm:text-[18px] transition-all duration-300 peer-focus:-top-4 peer-focus:text-[14px] peer-focus:text-gray-500 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[14px] peer-[:not(:placeholder-shown)]:text-gray-500 z-0"
        >
          Email
        </label>
        {errors.email && <span className="text-red-500 text-[14px]">{errors.email}</span>}
      </div>

      {/* Textarea for Message */}
      <div className="flex flex-col gap-2 relative mt-2">
        <label htmlFor="message" className="text-[16px] sm:text-[18px] mb-1 block">
          Tin nhắn
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Viết lời nhắn của bạn"
          rows={4}
          className={`w-full border-b py-3 text-[16px] sm:text-[18px] focus:outline-none transition-colors bg-transparent resize-y placeholder:text-gray-400 ${
            errors.message ? "border-red-500" : "border-gray-200 focus:border-primary"
          }`}
        ></textarea>
        {errors.message && <span className="text-red-500 text-[14px]">{errors.message}</span>}
      </div>

      {/* Checkbox */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="agree"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
            className="w-4.5 h-4.5 border border-[#0A050126] rounded focus:ring-primary-500 cursor-pointer accent-primary"
          />
          <label htmlFor="agree" className="text-[16px] sm:text-[18px] cursor-pointer select-none">
            Tôi đồng ý với điều khoản
          </label>
        </div>
        {errors.agree && <span className="text-red-500 text-[14px] mt-1">{errors.agree}</span>}
      </div>

      {/* Submit Button */}
      <div className="pt-4">
        <Button>XEM DỰ ÁN</Button>
      </div>
    </form>
  );
}
