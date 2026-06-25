'use client';

import Image from "next/image";
import Link from "next/link";
import menuList from "@/data/menuList.json";
import { Fragment, useState } from "react";

const Navbar = () => {

    const [isMenuClicked, setIsMenuClicked] = useState(false);

    return (
        <header className='w-full relative'>
            <div className="flex justify-between items-center">
                {/* NAIC Logo */}
                <Image
                    src="/naicLogo.svg"
                    alt="National Artificial Intelligence Center"
                    width={57.4}
                    height={44}
                />

                {/* Mobile Navbar */}
                {isMenuClicked ? 
                    <Image
                        src="ui/close.svg"
                        alt="X Icon to close menu"
                        width={44}
                        height={44}
                        onClick={() => setIsMenuClicked(false)}
                    /> :
                    <Image
                        src="ui/menu.svg"
                        alt="Menu Icon"
                        width={44}
                        height={44}
                        onClick={() => setIsMenuClicked(true)}
                    />
                }
            </div>
            {isMenuClicked &&
            <nav className="absolute w-full mt-5 z-10">
                <ul className="menu-list space-y-5 text-2xl">
                    {menuList.map((menu) => (
                        <Fragment key={menu.title}>
                            <li>
                                <Link href={menu.href}>{menu.title}</Link>
                                <Image src="ui/arrow-right.svg" alt="Arrow right" width={24} height={24} />
                            </li>
                            <hr />
                        </Fragment>
                        )
                    )}
                </ul>
            </nav>
            }
        </header>
    )
}

export default Navbar