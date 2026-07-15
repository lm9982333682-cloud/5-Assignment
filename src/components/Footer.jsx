import {
    FaInstagram,
    FaTwitter,
    FaBehance,
} from "react-icons/fa";

import logo from '../images/logo.svg'

const Footer = () => {
    return (
        <footer className=" mt-4 lg:px-0 px-4 ">
            <div className="max-w-350 mx-auto  py-10">

                {/* Top */}
                <div className="grid lg:grid-cols-4 grid-cols-2 gap-16">

                    {/* Logo */}
                    <div>

                        <img src={logo} alt="" />

                        <div className="flex gap-4 mt-10">

                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-slate-100 flex justify-center items-center hover:bg-black hover:text-white duration-300"
                            >
                                <FaInstagram size={20} />
                            </a>

                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-slate-100 flex justify-center items-center hover:bg-black hover:text-white duration-300"
                            >
                                <FaTwitter size={20} />
                            </a>

                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-slate-100 flex justify-center items-center hover:bg-black hover:text-white duration-300"
                            >
                                <FaBehance size={20} />
                            </a>

                        </div>
                    </div>

                    {/* Pages */}
                    <div>

                        <h3 className="text-md border-b-zinc-200 border-b pb-3">
                            Pages
                        </h3>

                        <ul className="space-y-5 mt-8">

                            {[
                                "Home",
                                "Services",
                                "About",
                                "Jobs",
                                "Contact",
                            ].map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-black after:duration-300 hover:after:w-full"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <button className="bg-black text-white lg:px-8 md:px-6 px-4  sm:py-4 py-2 cursor-pointer rounded-full text-sm mt-5">
                            More Templates
                        </button>
                    </div>

                    {/* CMS */}

                    <div>

                        <h3 className="text-md border-b-zinc-200 border-b pb-3">
                            CMS
                        </h3>

                        <ul className="space-y-5 mt-8">

                            {[
                                "Work",
                                "Work Single",
                                "Blog",
                                "Blog Single",
                                "Shop",
                                "Shop Single",
                            ].map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-black after:duration-300 hover:after:w-full"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>

                    </div>

                    {/* Utility */}

                    <div>

                        <h3 className="text-md border-b-zinc-200 border-b pb-3">
                            Utility Pages
                        </h3>

                        <ul className="space-y-5 mt-8">

                            {[
                                "404 Error Page",
                                "Password Protected",
                                "Style Guide",
                                "Licensing",
                                "Changelog",
                            ].map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-black after:duration-300 hover:after:w-full"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>

                    </div>

                </div>

                {/* Bottom */}

                <div className="border-t border-gray-200 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">

                    <p className="text-gray-500 text-center md:text-left">
                        © Made by{" "}
                        <span className="font-semibold text-black">
                            Pawel Gola
                        </span>{" "}
                        — Powered by Webflow
                    </p>

                    <div className="flex gap-8">
                        <a
                            href="#"
                            className="hover:text-black text-gray-500 duration-300"
                        >
                            Privacy
                        </a>

                        <a
                            href="#"
                            className="hover:text-black text-gray-500 duration-300"
                        >
                            Imprint
                        </a>
                    </div>

                </div>

            </div>
        </footer>
    );
};

export default Footer;