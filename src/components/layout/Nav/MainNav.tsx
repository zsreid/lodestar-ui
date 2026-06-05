//import {useState} from 'react';
//import { Link } from "react-router";
import BaseButton from "../../UI/BaseButton";
import { LuMoon, LuSparkle } from "react-icons/lu";

function MainNav() {
    //const [isOpen, setIsOpen] = useState(false);

    const scrollToSection = (href: string) => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        //setIsOpen(false);
    };


    const navItems = [
        { name: 'Platform', href: '#platform'},
        { name: 'Modules', href: '#modules'},
        { name: 'Compliance', href: '#compliance'},
    ]
    return (
        <>
            <header className="sticky top-0 left-0 w-full z-50 transition duration-300 ease-in-out bg-white/80 backdrop-blur-md border-b border-gray-300"
                >
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                    {/* Logo */}
                    <div>
                        <button
                            onClick={() => scrollToSection('#hero')}
                            className="cursor-pointer flex items-center gap-1"
                        >
                            <span>
                                <LuSparkle className="size-6 fill-black stroke-[.5] dark:fill-white" />
                            </span>
                            <span className="text-lg text-semibold tracking-light font-sans text-black">Lodestar</span>
                        </button>
                    </div>

                    {/* Links */}
                    <nav className="space-x-6 hidden md:flex">
                        {navItems.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => scrollToSection(item.href)}
                            className={`cursor-pointer transition duration-300 text-sm text-gray-500 ease-in-out hover:text-gray-900`}
                        >
                            {item.name}
                        </button>
                        ))}
                    </nav>

                    <div className="flex flex-nowrap items-center gap-3">
                        <BaseButton
                            variant="secondary"
                            className="px-2! h-9"
                        >
                            <span>
                                <LuMoon size={16} className="text-[#000000]" />
                            </span>
                        </BaseButton>
                        <BaseButton
                            variant="primary"
                            onClick={() => scrollToSection('#contact')}
                            className="h-9"
                        >
                            <span>Sign In</span>
                        </BaseButton>
                    </div>
                </div>
            </header>
        </>
    )
}

export default MainNav