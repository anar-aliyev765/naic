'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Fragment, useState } from 'react';
import menuList from '@/data/menuList.json';

const iconsPath = 'assets/icons/';

const Navbar = () => {
  const [isMenuClicked, setIsMenuClicked] = useState(false);

  return (
    <header className="relative w-full bg-black px-6 py-5">
        {/* Top Bar */}
        <div className="flex items-center justify-between">
            <Image
                src="/assets/logos/naicLogo.svg"
                alt="National Artificial Intelligence Center Logo"
                width={57}
                height={44}
                priority
            />

            <Image
                src={isMenuClicked ? iconsPath.concat('close.svg') : iconsPath.concat('menu.svg')}
                alt={isMenuClicked ? 'Close menu' : 'Open menu'}
                width={44}
                height={44}
                onClick={() => setIsMenuClicked(!isMenuClicked)}
            />
        </div>

        {/* Mobile Menu */}
        {isMenuClicked && (
            <nav className="asbolute left-0 top-full z-50 min-h-screen w-full overflow-hidden bg-black px-1.5 pt-8">
                {/* Purple Glow Effects */}
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute -left-64 top-20 h-72 w-72 rounded-full bg-linear-to-r from-[#5B61FF] via-[#FF96D5] to-[#D77E6B] blur-3xl" />
                    <div className="absolute -right-64 bottom-32 h-72 w-72 rounded-full bg-linear-to-r from-[#5B61FF] via-[#FF96D5] to-[#D77E6B] blur-3xl" />
                </div>

                {/* Menu Items */}
                <ul className="relative z-10">
                    {menuList.map((menu) => (
                    <Fragment key={menu.title}>
                        <li className="flex items-center justify-between py-6">
                            <Link
                                href={menu.href}
                                className="text-[2rem] font-semibold text-white transition-opacity hover:opacity-80"
                                onClick={() => setIsMenuClicked(false)}
                            >
                                {menu.title}
                            </Link>

                            <Image
                                src={iconsPath.concat('arrow-right.svg')}
                                alt="Arrow right"
                                width={24}
                                height={24}
                            />
                        </li>

                        <hr className="border-white/10" />
                    </Fragment>
                    ))}
                </ul>
            </nav>
        )}
    </header>
  );
};

export default Navbar;