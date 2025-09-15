import React from 'react';
import BlurText from "./BlurText";

export default function NeolithIconicHero() {
    return (

        <>

            <section className="w-screen relative min-h-screen">

                {/* Background visuals */}
                <div className="absolute inset-0 z-[1] overflow-hidden">
                    <img
                        src="https://a.storyblok.com/f/150360/813x457/0b27533ba5/dev_iconic-design-9.jpg/m/"
                        alt=""
                        className="w-full h-screen object-cover brightness-[0.85] absolute inset-0 z-[1]"
                    />
                    <video
                        src="https://a.storyblok.com/f/150360/x/5a6ae61f40/home_teaser_iconic-design_sincopy.mp4"
                        muted
                        loop
                        autoPlay
                        playsInline
                        className="w-full h-screen object-cover absolute inset-0 z-[2] opacity pointer-events-none"
                    />
                </div>

                {/* Diagonal line decoration */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 3571 2135"
                    className="absolute w-[65vw] h-auto top-0 left-0 z-[3] opacity-70"
                >
                    <path
                        d="M0,2135,1547.15,587.74V2024L3571,0"
                        fill="none"
                        stroke="currentColor"
                    />
                </svg>

                {/* Centered content */}
                <div className="relative z-[5] min-h-[90vh] flex flex-col items-center justify-center">
                    <div className="flex flex-col items-center">
                        <section className="w-full max-w-5xl px-6">
                            <div>



                                <h1
                                    className="font-['Playfair_Display',serif] font-bold m-0 p-0 leading-tight tracking-[0.03em] text-center max-[900px]:text-[2.6rem]"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(300deg, rgba(255,255,255,1) 50%, rgba(48,56,60,0.85) 50%)',
                                        WebkitBackgroundClip: 'text',
                                        backgroundClip: 'text',
                                        color: 'transparent',
                                        fontSize: '5.26rem',
                                    }}
                                >Neolith Iconic Design
                                </h1>
                            </div>

                        </section>

                    </div>
                </div>

                {/* Footer and social icons */}
                <div className="absolute bottom-0 w-screen flex justify-between items-end z-[6] px-[6vw] py-[2vw] bg-transparent">
                    <div className="flex items-center gap-[2vw]">
                        <div className="flex items-center">
                            <a href="/en/contact" aria-label="Contact">
                                <svg
                                    id="icon-mail"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 32 32"
                                    fill="currentColor"
                                    className="w-6 h-6"
                                >
                                    <path d="M2,6.76V25.24H30V6.76Zm1,1H29v2.31L16,14.93,3,10.07ZM29,24.24H3V11.13L16,16l13-4.87Z" />
                                </svg>
                            </a>
                        </div>
                        <div className="w-[1.5em]" />
                        <a href="/en/newsletter" className="cursor-pointer">
                            <h2 className="text-[1.16rem] tracking-[0.06em] text-[#eee] font-normal uppercase opacity-75 m-0 ml-[0.7em] mr-[0.8em]">
                                Newsletter
                            </h2>
                        </a>
                    </div>

                    <div className="flex items-center gap-[2vw]">
                        <div className="flex items-center gap-[1vw]">
                            <a
                                href="https://www.facebook.com/NeolithGroup"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="inline-flex"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 32 32"
                                    fill="currentColor"
                                    className="w-6 h-6"
                                >
                                    <path d="M22.52,17.75l.77-5.07H18.43V9.39a2.54,2.54,0,0,1,2.3-2.75,2.65,2.65,0,0,1,.56,0H23.5V2.34A27.19,27.19,0,0,0,19.57,2C15.57,2,13,4.43,13,8.82v3.86H8.5v5.07H13V30h5.49V17.75Z" />
                                </svg>
                            </a>
                            <a
                                href="https://www.instagram.com/neolithofficial/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="inline-flex"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 32 32"
                                    fill="currentColor"
                                    className="w-6 h-6"
                                >
                                    <path d="M16,8.82A7.18,7.18,0,1,0,23.18,16h0A7.17,7.17,0,0,0,16,8.82Zm0,11.85A4.67,4.67,0,1,1,20.67,16,4.67,4.67,0,0,1,16,20.67ZM25.15,8.53a1.68,1.68,0,1,1-1.68-1.67h0a1.66,1.66,0,0,1,1.67,1.66Z" />
                                </svg>
                            </a>
                            {/* Add other social icons similarly */}
                        </div>
                        <div className="w-[1.5em]" />
                        <h2 className="text-[1.16rem] tracking-[0.06em] text-[#eee] font-normal uppercase opacity-75 m-0 ml-[0.7em] mr-[0.8em]">
                            social
                        </h2>
                    </div>
                </div>


            </section>

            {/* Description Section with animations */}
            <section className="w-full py-10 bg-[#f6f5ef] relative">
                <div className="hidden md:block absolute inset-0 pointer-events-none z-0 background-gallery" />
                <div className="relative max-w-4xl mx-auto z-10 flex flex-col items-center px-6">
                    <section className="w-full md:w-1/2 mx-auto">
                        <div className="mb-8 opacity-0 animate-fadeInUp animation-fill-forwards">
                            <h2
                                className="text-4xl md:text-5xl font-semibold text-center border-b-4 border-[#212322] inline-block pb-2"
                                style={{ color: "#212322" }}
                            >
                                A revolutionary architectural surface
                            </h2>
                        </div>
                        <div className="opacity-0 animate-fadeInUp animation-fill-forwards animation-delay-150">
                            <p className="text-center text-lg md:text-xl text-[#212322] mt-4">
                                Step into a world of limitless creativity and groundbreaking innovation to create unique design and outstanding functionality.
                            </p>
                        </div>
                    </section>
                </div>
                <div className="hidden lg:block absolute right-8 top-24 w-[300px] h-[272px] overflow-hidden">
                    <div id="loremipsum_siderail_right_300x250_2" />
                </div>


                <style>{`
          @keyframes fadeInUp {
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeInUp {
            opacity: 0;
            transform: translateY(20px);
            animation: fadeInUp 1s forwards;
          }
          .animation-delay-150 {
            animation-delay: 0.15s;
          }
          .animation-fill-forwards {
            animation-fill-mode: forwards;
          }
        `}</style>

            </section>

        </>
    );
}
