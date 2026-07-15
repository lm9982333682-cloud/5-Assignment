import Marquee from "./Marquee";

const services = [
    {
        title: "Brand Strategy",
        description:
            "We help businesses define their unique brand message and branding positioning.",
        link: "About Strategy",
    },
    {
        title: "Visual Identity",
        description:
            "We create visual elements such as logos, packaging, and marketing materials for your brand.",
        link: "About Identity",
    },
    {
        title: "Digital Marketing",
        description:
            "We help businesses to promote their brand online and create engaging digital experiences.",
        link: "About Marketing",
    },
    {
        title: "Brand Management",
        description:
            "We help businesses to implement their brand across all touchpoints and ensure consistency.",
        link: "About Management",
    },
];

const Services = () => {
    return (
        <section className="">

            <div className="max-w-350 lg:px-0 px-4 mx-auto" >
                <Marquee />
            </div>

            <div className="max-w-350 mx-auto mt-12 lg:px-3 px-4  ">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((item, index) => (
                        <div
                            key={index}
                            className="bg-[#F7F7F5] min-h-100 p-14 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-2"
                        >
                            <div>
                                <h2 className="text-2xl font-serif leading-tight">
                                    {item.title}
                                </h2>

                                <p className="text-[20px] leading-[1.6] text-gray-700 mt-5">
                                    {item.description}
                                </p>
                            </div>

                            <a
                                href="#"
                                className="relative inline-block w-fit text-xl font-medium after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-px after:bg-black after:transition-all after:duration-300 hover:after:w-0"
                            >
                                {item.link}
                            </a>
                        </div>
                    ))}
                </div>
                
            </div>


        </section>
    );
};

export default Services;