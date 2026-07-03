"use client";

import { useDevice } from "@/hooks/use-device";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import NavbarMb from "./NavbarMb";
import { BiMenu, BiSearch } from "react-icons/bi";
import { FLAG } from "@/lib/constant";
import Container from "../ui/Container";
import { HeaderLogo } from "@/assets";

const data = {
  headerLogo: HeaderLogo,
  headerLinks: [
    // {
    //   href: "/about-us",
    //   label: "Về chúng tôi",
    // },
    {
      href: "/",
      label: "Trang chủ",
    },
    {
      href: "/ve-chung-toi",
      label: "Về chúng tôi",
    },
    {
      href: "/du-an",
      label: "Dự án",
    },
    // {
    //   href: "/property-management",
    //   label: "Quản lý bất động sản",
    // },
    // {
    //   href: "/contact",
    //   label: "Phát triển bền vững",
    // },
    {
      href: "/tin-tuc",
      label: "Tin tức",
    },
    {
      href: "/tuyen-dung",
      label: "Tuyển dụng",
    },
    {
      href: "/lien-he",
      label: "Liên hệ",
    },
  ],

  footer: {
    about: {
      title: "Về Đông Hoà",
      links: [
        { label: "Về chúng tôi", href: "/about" },
        { label: "Dự án", href: "/projects" },
        { label: "Tin tức", href: "/news" },
        { label: "Liên hệ", href: "/contact" },
        { label: "Tư vấn", href: "/consulting" },
      ],
    },
    service: {
      title: "Dịch vụ",
      links: [
        { label: "Phân phối", href: "/services/distribution" },
        { label: "Tư vấn", href: "/services/consulting" },
        { label: "Quản lý", href: "/services/management" },
        { label: "Dự án", href: "/services/projects" },
        { label: "Tin tức", href: "/services/news" },
      ],
    },
  },
};

export default function Header({ data: _ }: { data?: any }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const pathname = usePathname();

  const { isMobile } = useDevice();
  const normalizedPathname = pathname?.replace(/\/$/, "");
  const shouldHideHeader = normalizedPathname?.endsWith("/latien");

  useEffect(() => {
    if (isDrawerOpen && isMobile) {
      document.body.classList.add("hide-scroll");
    } else {
      document.body.classList.remove("hide-scroll");
    }
  }, [isDrawerOpen, isMobile]);

  const onOpen = () => {
    if (!isMobile) return;

    setIsDrawerOpen(true);
  };

  const onClose = () => {
    setIsDrawerOpen(false);
  };

  if (shouldHideHeader) {
    return null;
  }

  return (
    <header className="bg-white sticky top-0 z-50 shadow-lg">
      <Container>
        <div className="flex items-center h-20 justify-between">
          <Link href="/" className="shrink-0">
            <div className="relative h-18 w-64 shrink-0">
              <Image src={data?.headerLogo} alt="Dong Hoa Property Logo" sizes="200px" fill className="object-contain object-left" priority />
            </div>
          </Link>

          <div className="flex lg:gap-8 gap-2 items-center">
            <Navbar headerLinks={data?.headerLinks || []} />

            <div className="hidden lg:flex items-center space-x-6">
              <div className="flex items-center gap-6">
                {FLAG.map((flag) => (
                  <button key={flag.name} className="flex items-center justify-center w-6 h-6 overflow-hidden">
                    <Image src={flag.image} alt={flag.name} width={24} height={16} className="object-cover w-full h-full" />
                  </button>
                ))}
              </div>
            </div>

            <button className="text-gray-700 hover:text-primary-500 h-6 transition-colors cursor-pointer">
              <span className="leading-6">
                <BiSearch />
              </span>
            </button>

            <div className="lg:hidden flex items-center">
              <button onClick={onOpen} className="text-gray-700 hover:text-primary-500 transition-colors p-2" aria-label="Open Menu">
                <span className="text-3xl">
                  <BiMenu />
                </span>
              </button>
            </div>
          </div>
        </div>
      </Container>

      <NavbarMb isDrawerOpen={isDrawerOpen} onClose={onClose} headerLinks={data?.headerLinks || []} />
    </header>
  );
}
