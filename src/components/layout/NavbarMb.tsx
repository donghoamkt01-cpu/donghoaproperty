import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BiSearch, BiX } from "react-icons/bi";
import { Img } from "../ui/Img";

function NavbarMb({ isDrawerOpen, onClose, headerLinks }: { isDrawerOpen: boolean; onClose: () => void; headerLinks: any[] }) {
  const pathName = usePathname();
  const currentHref = pathName.split("/")[pathName.split("/").length - 1];

  return (
    <>
      {isDrawerOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity" onClick={onClose} />}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[80%] bg-white z-50 shadow-xl transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex items-center justify-between border-b border-gray-100">
          <div className="relative h-8 w-32">
            <Image src="/images/logo.webp" alt="Dong Hoa Property Logo" fill priority className="object-contain" sizes="(max-width: 768px) 100vw, 120px" />
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-primary-500 p-2" aria-label="Close Menu">
            <span className="text-2xl">
              <BiX />
            </span>
          </button>
        </div>

        <div className="flex flex-col py-4 overflow-y-auto">
          {headerLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className={`px-6 py-3 text-base font-medium transition-colors hover:bg-gray-50 hover:text-primary-500 border-l-4 ${
                link?.href === `/${currentHref}` || (index === 0 && pathName === "/") ? "text-primary-500 border-primary-500 bg-primary/5" : "text-gray-700 border-transparent"
              }`}
              onClick={onClose}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="mt-auto p-6 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button className="flex items-center justify-center w-8 h-5 overflow-hidden rounded-sm ring-1 ring-primary-500 p-[1px]">
              <Image
                src="/images/flag-vi.webp"
                width={30} // kích thước gốc
                height={20} // kích thước gốc
                style={{ width: "24px", height: "auto" }} // 👈 thêm height: 'auto'
                alt="English"
              />
            </button>
            <button className="flex items-center justify-center w-8 h-5 overflow-hidden rounded-sm ring-1 ring-gray-300 opacity-60 hover:opacity-100 transition-opacity">
              <Image src="/images/flag-en.webp" width={30} height={20} className="w-6 h-auto" alt="English" />
            </button>
          </div>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-700">
            <span>
              <BiSearch />
            </span>
          </button>
        </div>
      </div>
    </>
  );
}

export default NavbarMb;
