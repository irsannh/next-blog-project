"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeToggle } from "./mode-toggle";
import AddBlog from "./blogs/add-blog";
import { Button } from "./ui/button";

const navMenu: {
  title: string;
  path: string;
}[] = [
  {
    title: "Category",
    path: "/category",
  },
  {
    title: "Blogs",
    path: "/blogs",
  },
  {
    title: "Articles",
    path: "/articles",
  },
  {
    title: "News",
    path: "/news",
  },
];

export default function Header() {
  const pathname = usePathname();
  const isActive =
    "relative inline-block text-foreground focus:outline-hidden before:absolute before:bottom-0.5 before:start-0 before:w-full before:h-1 before:bg-primary";
  const isInActive =
    "relative inline-block text-foreground focus:outline-hidden ";
  return (
    <>
      {/* ========== HEADER ========== */}
      <header className="flex flex-wrap lg:justify-start lg:flex-nowrap z-50 w-full py-7 bg-navbar">
        <nav className="relative max-w-7xl w-full flex flex-wrap lg:grid lg:grid-cols-12 basis-full items-center px-4 md:px-6 lg:px-8 mx-auto">
          <div className="lg:col-span-3 flex items-center">
            {/* Logo */}
            <h1 className="font-bold text-3xl">BlogSite</h1>
            {/* End Logo */}
            <div className="ms-1 sm:ms-2"></div>
          </div>
          {/* Button Group */}
          <div className="flex items-center gap-x-1 lg:gap-x-2 ms-auto py-1 lg:ps-6 lg:order-3 lg:col-span-3">
            <ModeToggle />
            <AddBlog
              title="Add New Blog"
              description="Create your new blog here. Click save when you're
                done."
            >
              <Button>Add Blog</Button>
            </AddBlog>

            <div className="lg:hidden">
              <button
                type="button"
                className="hs-collapse-toggle size-9.5 flex justify-center items-center text-sm font-semibold rounded-xl bg-layer border border-layer-line text-layer-foreground hover:bg-layer-hover focus:outline-hidden focus:bg-layer-focus disabled:opacity-50 disabled:pointer-events-none"
                id="hs-pro-hcail-collapse"
                aria-expanded="false"
                aria-controls="hs-pro-hcail"
                aria-label="Toggle navigation"
                data-hs-collapse="#hs-pro-hcail"
              >
                <svg
                  className="hs-collapse-open:hidden shrink-0 size-4"
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1={3} x2={21} y1={6} y2={6} />
                  <line x1={3} x2={21} y1={12} y2={12} />
                  <line x1={3} x2={21} y1={18} y2={18} />
                </svg>
                <svg
                  className="hs-collapse-open:block hidden shrink-0 size-4"
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          </div>
          {/* End Button Group */}
          {/* Collapse */}
          <div
            id="hs-pro-hcail"
            className="hs-collapse hidden overflow-hidden transition-all duration-300 basis-full grow lg:block lg:w-auto lg:basis-auto lg:order-2 lg:col-span-6"
            aria-labelledby="hs-pro-hcail-collapse"
            role="region"
          >
            <div className="flex flex-col gap-y-4 gap-x-0 mt-5 lg:flex-row lg:justify-center lg:items-center lg:gap-y-0 lg:gap-x-7 lg:mt-0">
              {navMenu.map((menu, i) => (
                <div key={i}>
                  <Link
                    className={clsx(
                      pathname === menu.path ? isActive : isInActive,
                    )}
                    href={menu.path}
                    aria-current="page"
                  >
                    {menu.title}
                  </Link>
                </div>
              ))}
            </div>
          </div>
          {/* End Collapse */}
        </nav>
      </header>
      {/* ========== END HEADER ========== */}
    </>
  );
}
