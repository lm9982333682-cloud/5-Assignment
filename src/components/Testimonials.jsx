const testimonials = [
    {
        id: 1,
        logo: `https://cdn.prod.website-files.com/63c3f1995d4c3581bbc944b5/63c418ce6a0062cf2d279e35_client-logo-02.svg`,
        title: "“We couldn't be happier with the branding strategy developed.”",
        desc1:
            "We approached Øliv for a complete rebranding of our company and we couldn't be happier with the results. Their market research and analysis helped us define our target audience and unique brand positioning. Their team then created a visually compelling logo and consistent branding across all touchpoints.",
        desc2:
            "The new brand has helped us stand out in the market and increase sales. We highly recommend Øliv to any business looking to rebrand or refresh their brand.",
    },
    {
        id: 2,
        logo: "https://cdn.prod.website-files.com/63c3f1995d4c3581bbc944b5/63c418cea9dabef95143b0c1_client-logo-06.svg",
        title: "“Expert Brand Management from Øliv”",
        desc1:
            "As a growing business, it was important for us to have a strong and consistent brand. Øliv's brand management services helped us achieve this. They conducted a thorough brand audit and provided valuable insights and recommendations.",
        desc2:
            "Their ongoing monitoring and implementation of our brand has helped us maintain consistency and stay aligned with our business goals. We couldn't be happier with the results and highly recommend Øliv's brand management services.",
    },
];



const Testimonials = () => {
    return (
        <section className="py-15">
            <div className="max-w-250 mx-auto px-6">

                {testimonials.map((item) => (
                    <div
                        key={item.id}
                        className="grid lg:grid-cols-[20%_auto] lg:gap-24 md:gap-15 sm:gap-10 gap-5 py-16 border-b border-gray-200 last:border-b-0"
                    >
                        {/* Left */}
                        <div className="flex items-start">
                            <h3 className="text-4xl font-bold tracking-wide">
                                
                            </h3>

                            <img src={item.logo} alt="" />
                        </div>

                        {/* Right */}
                        <div>

                            <h2 className="font-serif lg:text-[38px] text-[28px]  leading-tight">
                                {item.title}
                            </h2>

                            <p className=" my-3 text-lg leading-8 text-gray-700">
                                {item.desc1}
                            </p>

                            <p className=" text-lg leading-7 text-gray-700">
                                {item.desc2}
                            </p>

                        </div>
                    </div>
                ))}

            </div>
        </section>
    );
};

export default Testimonials;