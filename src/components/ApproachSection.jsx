import { ArrowUpRight } from "lucide-react";



const ApproachSection = () => {
    return (
        <section className="py-24">
            <div className="max-w-350  flex  flex-col  gap-5 mx-auto px-6">
 
                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Left Card */}
                    <div className="bg-[#EEF3FA] p-16 min-h-115 flex flex-col justify-between">
                        <div>
                            <span className="text-lg">Services</span>

                            <h2 className="text-2xl  font-serif leading-tight mt-16">
                                Our Approach to
                                <br />
                                Branding.
                            </h2>
                        </div>

                        <button className="flex w-fit py-4 cursor-pointer px-8 items-center gap-2 bg-black text-white rounded-full   text-sm hover:bg-gray-800 duration-300">
                            About Oliv
                            <ArrowUpRight size={22} />
                        </button>
                    </div>
 
                    <div className="bg-[#EEF3FA] uppercase p-16 pt-0 min-h-115 flex flex-col   justify-between">
                        <div>
                            <h2 className="text-lg font-serif font-light leading-tight mt-16">
                                Helping Brands<br />
                                Stand Out
                                
                              
                            </h2>
                        </div>

                        <p className=" text-2xl  " >Bold Moves, <br />
                            Big Impact.</p>
                    </div>

                    <div className="bg-[#f8f8f8] uppercase p-16 pt-0 min-h-115 flex flex-col   justify-between">
                        <div>
                            <h2 className="text-lg font-serif font-light leading-tight mt-16">
                                How We Work
                                with Our Client
                                
                              
                            </h2>
                        </div>

                        <p className=" text-2xl  " >
                            Honesty is the <br />
                            Best Policy.
                        </p>
                    </div>

                    {/* Other Cards */}




                </div>

                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Left Card */}

                    <div></div>
                    <div className="bg-[#f8f8f8] uppercase p-16 pt-0 min-h-115 flex flex-col   justify-between">
                        <div>
                            <h2 className="text-sm font-serif font-light leading-tight mt-16">
                                Collaboration is Key


                            </h2>
                        </div>

                        <p className=" text-xl leading-8  " >
                            Building Strong
                            Partnerships.
                        </p>
                    </div>

                    <div className="bg-[#f8ede3] uppercase p-16 pt-0 min-h-115 flex flex-col   justify-between">
                        <div>
                            <h2 className="text-sm font-serif font-light leading-tight mt-16">
                                Our Approach


                            </h2>
                        </div>

                        <p className=" text-xl leading-8  " >
                            Achieving <br />
                            Real Results.
                        </p>
                    </div>

                    <div className="bg-[#fffae7] uppercase p-16 pt-0 min-h-115 flex flex-col   justify-between">
                        <div>
                            <h2 className="text-sm font-serif font-light leading-tight mt-16">
                                Our Philosophy



                            </h2>
                        </div>

                        <p className=" text-xl leading-8  " >
                            Building Trust, <br />
                            Not Pitching.
                        </p>
                    </div>





                </div>

            </div>
        </section>
    );
};

export default ApproachSection;