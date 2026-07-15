import { ChevronDown } from "lucide-react";
import logo from '../images/logo.svg'

const Header = () => {


    const aStyle = `relative  inline-block hover:text-gray-600 transition-all duration-700
    after: content - ['']
    after: absolute
    after: left - 0
    after: bottom - 0
    after: w - 0
    after: h - [1px]
    after: bg - black
    after: transition - all
    after: duration - 700
    hover: after: w - full`;




    return (
        <header className="border-b sticky bg-white z-50 shadow top-0 border-gray-200">
            <div className="max-w-350 mx-auto px-6 py-3 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                        <img src={logo} alt="" />


                    </div>

                    <button className="bg-[#F2E5D9] sm:block hidden  px-4 py-2 rounded-full text-sm font-medium hover:bg-[#ead9ca] duration-300">
                        We are hiring!
                    </button>
                </div>

                <div className=" flex  gap-15 " >


                    {/* Menu */}
                    <nav className="hidden lg:flex items-center gap-7  ">

                        {["Work", "Services", "About", "Blog", "Pages"].map(value => (<NavbarLink titile={value} key={value} />))}
                       
                    
                        <a href="#" className="relative">
                            Cart
                            <span className="ml-2 py-1 px-2  rounded-full   bg-[#eeded5] ">0</span>
                        </a>
                    </nav>

                    {/* Button */}
                    <button className="border cursor-pointer transition-all  border-black lg:px-6 px-4   py-2 rounded-full lg:text-lg lg:text-md hover:bg-black hover:text-white duration-500">
                        Get in Touch
                    </button>
                </div>

            </div>
        </header>
    );
};

const NavbarLink = ({ titile }) => {
    return (<a
        href="#"
        className="relative inline-block hover:text-gray-600 transition-all duration-700
  after:content-['']
  after:absolute
  after:left-0
  after:bottom-0
  after:w-0
  after:h-px
  after:bg-black
  after:transition-all
  after:duration-700
  hover:after:w-full"
    >
        {titile}
    </a>)
}

export default Header;