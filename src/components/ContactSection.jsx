import { ArrowUpRight } from "lucide-react";

const ContactSection = () => {
    return (
        <section className="py-5 lg:px-0 px-4 ">
            <div className="max-w-350 mx-auto ">
                <div className="bg-[#F3F8F8] px-16 lg:px-28 py-15">

                    <div className="grid lg:grid-cols-12 gap-12">

                        {/* Left Side */}
                        <div className="lg:col-span-3">
                            <p className="text-lg capitalize tracking-wide">
                                Contact
                            </p>
                        </div>

                        {/* Right Side */}
                        <div className="lg:col-span-9">

                            <h2 className="font-serif  lg:text-[72px] md:text-[60px] sm:text-[40px] text-[30px] leading-[1.1] tracking-tight max-w-225   ">
                                Let's start building your brand's unique story together.
                            </h2>

                            <p className=" lg:my-12 md:my-10 sm:my-8 my-6 text-[22px] leading-[1.7] text-gray-700 max-w-175">
                                Want to see what a difference a strong brand can make?
                                Request a consultation today.
                            </p>

                            <button className="group  inline-flex items-center cursor-pointer gap-3 bg-black text-white rounded-full px-10 py-5 text-xl hover:bg-gray-800 transition-all duration-300">
                                Get In Touch
                                <ArrowUpRight
                                    size={22}
                                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                                />
                            </button>

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default ContactSection;