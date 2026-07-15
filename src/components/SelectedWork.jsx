const works = [
    {
        id: 1,
        title: "Invision Studio",
        category: "Marketing",
        image:
            "https://cdn.prod.website-files.com/63c3f1995d4c354236c944de/63c6b981e34f347cacdc73b6_project-01-thumb.webp",
        bg: "bg-[#F7D7DD]",
    },
    {
        id: 2,
        title: "Square Media",
        category: "Branding",
        image:
            "https://cdn.prod.website-files.com/63c3f1995d4c354236c944de/63c6b96d86c0c985079d8d60_project-02-thumb.webp",
        bg: "bg-[#E8F2CC]",
    },
    {
        id: 3,
        title: "Vision Design",
        category: "Social Medial",
        image:
            "https://cdn.prod.website-files.com/63c3f1995d4c354236c944de/63c6b953a2c1a5706f63bbe1_project-03-thumb.webp",
        bg: "bg-[#F7D7DD]",
    },
    {
        id: 4,
        title: "Design Bros",
        category: "Branding",
        image:
            "https://cdn.prod.website-files.com/63c3f1995d4c354236c944de/63c6b943f334e17d7007a0ea_project-04-thumb.webp",
        bg: "bg-[#E8F2CC]",
    },
];

const SelectedWork = () => {
    return (
        <section className="">
            <div className="max-w-350 mx-auto px-6">
                {/* Heading */}
                <div className="flex items-center justify-between mb-8">
                    <h2 className=" sm:text-4xl text-3xl font-serif">Selected Work</h2>

                    <button className="border border-black cursor-pointer rounded-full sm:px-6 px-4 sm:py-2 py-1 text-lg hover:bg-black hover:text-white duration-300">
                        All Work
                    </button>
                </div>

                {/* Cards */}
                <div className="grid lg:grid-cols-2 gap-8">
                    {works.map((item) => (
                        <div key={item.id}>
                            {/* Image */}
                            <div
                                className={`${item.bg} overflow-hidden group cursor-pointer`}
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full sm:h-140 object-cover transition duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-between mt-1">
                                <h3 className="text-xl font-serif">{item.title}</h3>

                                <span className="border hover:bg-black hover:text-white cursor-pointer transition-all duration-700 border-black rounded-full px-4 py-1 text-lg">
                                    {item.category}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SelectedWork;