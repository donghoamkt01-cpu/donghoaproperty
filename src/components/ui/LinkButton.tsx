import { BiRightArrow } from "react-icons/bi";

export default function LinkButton({ text }: { text: string }) {
  return (
    <button className="flex gap-2 items-center cursor-pointer text-[16px] sm:text-[18px] leading-[150%] font-medium hover:text-primary-500 transition">
      {text}
      <span className="material-symbols-outlined text-icon-sm!">
        <BiRightArrow />
      </span>
    </button>
  );
}
