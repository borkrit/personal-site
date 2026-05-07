import React from "react";
import Link from "next/link";

const MENU_LINK =[
    {
        id: "home",
        title: "Home",
    },
    {
        id: "about",
        title: "About",

    },
    {
        id:"portfolio",
        title: "Portfolio",
    },
    {
        id: "contact",
        title: "Contact",
    }
]

const Header: React.FC = () => {
    return (
        <header className="bg-white dark:bg-gray-800
        flex justify-center items-center gap-2
        p-4 rounded-md 
        m-2

        " >
            <Link href="/" className="absolute left-4" >PVS</Link>

            {
                MENU_LINK.map((link) => (
                    <Link href={`/#${link.id}`} key={link.id}>{link.title}</Link>
                ))
            }
        </header>
    )
}
export default Header