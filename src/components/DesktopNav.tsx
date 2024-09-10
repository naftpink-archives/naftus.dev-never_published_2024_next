"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";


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

const Nav = () => {
    const pathname = usePathname();
    const isActive = (link: NavLink) => link.href === pathname; 
    return (
        <nav className="flex gap-8">
            {links.map((link, index) => {
            return <Link href={link.href} key={index} className={`${isActive(link) && "text-accent border-b-2 border-accent"} capitalize font-medium hover:text-accent transition-all`}>
                {link.name}
                </Link>
        })}

        </nav>
    )
}

export default Nav;