const AboutSection = () => {
    return (
        <section className="lg:py-15">
            <div className="max-w-350 mx-auto px-6">

                {/* Heading */}
                <div className="max-w-230 mx-auto">
                    <h2 className="font-serif lg:text-[72px] md:text-[50px] sm:text-[40px] text-[30px] leading-[1.15] tracking-tight">
                        Crafting Exceptional Digital Experiences Across AI Platforms: Our
                        Goal at Øliv.
                    </h2>
                </div>

                {/* Content */}
                <div className="max-w-230 mx-auto lg:mt-20 mt-5 grid md:grid-cols-2 lg:gap-20 md:gap-15 sm:gap-10 gap-5 ">
                    <p className="text-[20px] leading-loose text-gray-700">
                        At Øliv, our goal is to craft exceptional digital experiences across
                        all platforms. In today's digitally driven world, having a strong
                        online presence is paramount for businesses to connect with their
                        target audience effectively. We understand the importance of
                        delivering seamless and engaging experiences that leave a lasting
                        impression.
                    </p>

                    <p className="text-[20px] leading-loose text-gray-700">
                        Our team of skilled designers, developers, and digital strategists
                        collaborate to create customized digital solutions tailored to your
                        unique business needs. Whether it's designing a user-friendly
                        website, developing a mobile application, or enhancing your
                        e-commerce platform, we strive to provide solutions that not only
                        meet but exceed your expectations.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default AboutSection;