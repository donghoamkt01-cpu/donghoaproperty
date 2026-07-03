import { ChevronUp } from "lucide-react";

export function FaqItem({ question, answer, isOpen, toggleAccordion }: { question: string; answer: string; isOpen: boolean; toggleAccordion: () => void }) {
  return (
    <div className="border-b border-gray-200 py-5 cursor-pointer" onClick={toggleAccordion}>
      <div className="flex justify-between items-center group">
        <h3 className="font-bold transition-colors duration-300 group-hover:text-primary">{question}</h3>

        <span
          className={`material-symbols-outlined text-gray-700 
        transition-transform duration-300 ease-in-out
        ${isOpen ? "rotate-180" : "rotate-0"}`}
        >
          <ChevronUp />
        </span>
      </div>

      <div
        className={`grid transition-all duration-300 ease-in-out
      ${isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}
    `}
      >
        <div className="overflow-hidden">
          <p className="sm:text-lg leading-[150%] max-w-3xl pr-4 sm:pr-8">{answer}</p>
        </div>
      </div>
    </div>
  );
}
