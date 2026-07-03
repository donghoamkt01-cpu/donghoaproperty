export default function ButtonViewAll({ className = "", text = "Xem tất cả" }: { className?: string; text?: string }) {
  return (
    <button
      className={`w-fit text-[16px] sm:text-[18px] leading-[150%] font-medium text-primary-500 px-3 py-1.25 rounded-[12px] border border-[#0A050126] hover:bg-primary-500 hover:text-white transition-all duration-300 cursor-pointer ${className}`}
    >
      {text}
    </button>
  );
}
