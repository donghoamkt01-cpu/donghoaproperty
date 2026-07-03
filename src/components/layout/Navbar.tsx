"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function Navbar({ headerLinks }: { headerLinks: any[] }) {
  const pathName = usePathname();
  const currentHref = pathName.split("/")[pathName.split("/").length - 1];

  return (
    <nav className="hidden lg:flex  items-center py-1 xl:space-x-8 ">
      {headerLinks?.map((link: any, index: number) => (
        <Link
          key={index}
          href={link.href}
          className={`text-sm font-medium leading-4 transition-colors hover:text-primary-500 mx-2 ${
            link?.href === `/${currentHref}` || (index === 0 && pathName === "/") ? "text-primary-500 font-bold" : "text-black"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export default Navbar;
