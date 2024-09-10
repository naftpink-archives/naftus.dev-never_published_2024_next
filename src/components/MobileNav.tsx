"use client";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CiMenuFries } from "react-icons/ci";

interface NavLink {
    name: string;
    href: string;
}

type LinksType = NavLink[];

const links: LinksType = [
    {
        name: "home",
        href: "/",
    },
    {
        name: "about",
        href: "/about",
    },
];

const MobileNav = () => {
    const pathname = usePathname();
    const isActive = (link: NavLink) => link.href === pathname; 
    return (
       <Sheet>
        <SheetTrigger className="flex justify-center items-center">
            <CiMenuFries className="text-[32px] text-accent"/>
        </SheetTrigger>
        <SheetContent className="flex flex-col ">
            <div className="mt-32 mb-40 text-center text-2xl">
                <Link href="/">
                <h1 className="text-4xl font-semibold">
                    naftus<span className="text-accent">dev</span>
                </h1>
                </Link>
            </div>
            <nav className="flex flex-col justify-center items-center">
            {links.map((link, index) => {
            return <Link href={link.href} key={index} className={`${isActive(link) && "dark:text-accent border-b-2 dark:border-accent"} capitalize text-xl hover:text-accent transition-all`}>{link.name}</Link>
        })}
            </nav>
        </SheetContent>
       </Sheet>
    )
};

export default MobileNav;