
const team = [
    {
        name: "Annette Black",
        role: "Branding",
        image:
            "https://assets-global.website-files.com/63c3f1995d4c3581bbc944b5/63c68f2ecddac415070de2e8_team-01-p-500.webp",
    },
    {
        name: "Devon Lane",
        role: "Branding",
        image:"https://assets-global.website-files.com/63c3f1995d4c3581bbc944b5/63c68f2e0a57ab81ad90f31f_team-02-p-500.webp",
    },
    {
        name: "Chris Watson",
        role: "Branding",
        image:"https://assets-global.website-files.com/63c3f1995d4c3581bbc944b5/63c68f2ed7fe4b9a5bef7ee1_team-03-p-500.webp",
    },
];

import { FaInstagram, FaTwitter, FaBehance } from "react-icons/fa";

const TeamData = () => {
    return (
        <section className="">
            <div className="max-w-350  mx-auto mt-5 px-6">

                {/* Heading */}
                <div className="flex justify-between items-center mb-14">
                    <h2 className=" md:text-5xl sm:text-3xl text-2xl font-serif">
                        Our Team of Experts
                    </h2>

                    <button className="border rounded-full md:px-8 sm:px-6 px-4  lg:py-4 md:py-3 sm:py-2 py-1 cursor-pointer hover:bg-black hover:text-white duration-300">
                        About Us
                    </button>
                </div>

                <div className="grid lg:grid-cols-4 sm:grid-cols-2 gap-8">

                    {/* Left Card */}
                    <div className="bg-[#F3F8F8] p-14 flex flex-col justify-between">
                        <div>
                            <p className="uppercase text-sm">
                                Join The Team
                            </p>

                            <h3 className="font-serif text-3xl leading-tight mt-5">
                                Want to
                                <br />
                                shape the
                                <br />
                                future of
                                <br />
                                branding?
                            </h3>

                            <p className="text-gray-500 mt-5 leading-8">
                                Join us and shape the future of branding today!
                            </p>
                        </div>

                        <button className="bg-black text-white rounded-full px-8 py-4 w-fit">
                            About Oliv
                        </button>
                    </div>

                    {/* Team Cards */}
                    {team.map((item, index) => (
                        <div key={index}>

                            <div className="relative overflow-hidden group cursor-pointer">

                                <img
                                    src={item.image}
                                    alt=""
                                    className="w-full h-100 object-cover duration-500 group-hover:scale-105"
                                />

                                {/* Social Icons */}
                                <div
                                    className="
                  absolute
                  bottom-6
                  left-1/2
                  -translate-x-1/2
                  flex
                  gap-3
                  opacity-0
                  translate-y-10
                  group-hover:opacity-100
                  group-hover:translate-y-0
                  transition-all
                  duration-500
                "
                                >
                                    <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center hover:bg-white hover:text-black duration-300">
                                        <FaInstagram />
                                    </div>

                                    <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center hover:bg-white hover:text-black duration-300">
                                        <FaTwitter />
                                    </div>

                                    <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center hover:bg-white hover:text-black duration-300">
                                        <FaBehance />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-center mt-5">
                                <h3 className="text-xl font-serif">
                                    {item.name}
                                </h3>

                                <span className="border rounded-full cursor-pointer transition-all duration-700 hover:bg-black/90 hover:text-white px-5 py-1">
                                    {item.role}
                                </span>
                            </div>

                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default TeamData;