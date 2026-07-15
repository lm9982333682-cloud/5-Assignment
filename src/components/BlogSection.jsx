const blogs = [
    {
        id: 1,
        title: "The Importance of a Strong Brand Positioning",
        image:"https://cdn.prod.website-files.com/63c3f1995d4c354236c944de/63c6926c3e0cadb265cce971_post-01-thumb-p-500.webp",
    },
    {
        id: 2,
        title: "Creating a Consistent Brand Identity Across All Touchpoints",
        image:"https://cdn.prod.website-files.com/63c3f1995d4c354236c944de/63c692830763057ff261e841_post-02-thumb-p-500.webp",
    },
    {
        id: 3,
        title: "The Role of Market Research in Branding Strategy",
        image:
            "https://cdn.prod.website-files.com/63c3f1995d4c354236c944de/63c69293cb2ab32755a1a6d7_post-03-thumb-p-500.webp",
    },
    {
        id: 4,
        title: "The Impact of Social Media on Branding",
        image:
            "https://cdn.prod.website-files.com/63c3f1995d4c354236c944de/63c692a30a57ab0d6c9128fe_post-04-thumb-p-500.webp",
    },
];

const BlogSection = () => {
    return (
        <section className=" lg:px-0 px-4 ">
            <div className="max-w-350 mx-auto ">

                {/* Heading */}
                <div className="flex items-center justify-between mb-16">
                    <h2 className=" lg:text-5xl md:text-4xl sm:text-3xl text-2xl font-serif">
                        Insights on Branding
                    </h2>

                    <button className="border border-black cursor-pointer rounded-full sm:px-8 px-6 sm:py-3 py-2 text-sm hover:bg-black hover:text-white duration-300">
                        See All
                    </button>
                </div>

                {/* Blog Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="group cursor-pointer">

                            {/* Image */}
                            <div className="overflow-hidden">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-105 object-cover transition-all duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Content */}
                            <div className="">
                                <h3 className="font-serif text-xl leading-tight group-hover:underline">
                                    {blog.title}
                                </h3>

                                <a
                                    href="#"
                                    className="relative inline-block mt-8 text-xl
                  after:content-['']
                  after:absolute
                  after:left-0
                  after:-bottom-1
                  after:w-0
                  after:h-px
                  after:bg-black
                  after:transition-all
                  after:duration-300
                  hover:after:w-full"
                                >
                                    Read More
                                </a>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default BlogSection;