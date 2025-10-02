"use client";

import Image from "next/image";
import Link from "next/link";

export default function Services() {
    return (
        <>
            {/* Service Section */}
            <section className="service-one">
                <div
                    className="service-one__bg kidearn-splax"
                    data-para-options='{"orientation":"up","scale":1.5,"overflow":true}'
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 369">
                        <g transf   orm="translate(0,369) scale(0.05,-0.05)">
                            <path d="M4517 7359c-701-82-1096-398-1368-1099-248-640-417-846-879-1075-164-81-249-115-700-276-702-251-1101-573-1365-1099-550-1096 117-2640 1265-2927 367-91 998-110 1674-51 453 40 1043 45 1296 10 427-59 1099-221 1411-341l149-58v6527l-95 63c-395 264-902 383-1388 326z" />
                        </g>
                    </svg>
                </div>

                <div
                    className="service-one__shape kidearn-splax"
                    style={{ backgroundImage: `url(/images/about-bg-shape-1.png)` }}
                    data-para-options='{"orientation":"left","scale":1.5,"overflow":true}'
                ></div>

                <div className="container">
                    <div className="row gutter-y-30">
                        {[
                            {
                                img: "/images/service-1-1.jpg",
                                title: "Home-like environment",
                                color: "#75C137",
                            },
                            {
                                img: "/images/service-1-2.jpg",
                                title: "Safety and security",
                                color: "#26A6A1",
                            },
                            {
                                img: "/images/service-1-3.jpg",
                                title: "Quality educators",
                                color: "#F25334",
                            },
                            {
                                img: "/images/service-1-4.jpg",
                                title: "Play to learn",
                                color: "#FFAA23",
                            },
                        ].map((item, index) => (
                            <div
                                key={index}
                                className={`col-lg-3 col-md-6 wow fadeInUp ${index % 2 !== 0 ? "service-one__item--order" : ""
                                    }`}
                                data-wow-delay={`${(index + 1) * 100}ms`}
                            >
                                <div
                                    className="service-one__item"
                                    style={{ "--accent-color": item.color }}
                                >
                                    <div className="service-one__item__image-wrapper">
                                        <div
                                            className="service-one__item__image kidearn-tilt"
                                            data-tilt-options='{"glare":false,"maxglare":0,"maxtilt":7,"speed":700}'
                                        >
                                            <Image
                                                src={item.img}
                                                alt="kidearn"
                                                width={300}
                                                height={300}
                                                layout="responsive"
                                            />
                                        </div>
                                        <div className="service-one__item__ball"></div>
                                    </div>
                                    <h4 className="service-one__item__title">{item.title}</h4>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="about-one">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 wow fadeInLeft" data-wow-delay="200ms">
                            <div className="about-one__content">
                                <div className="sec-title text-left">
                                    <h6 className="sec-title__tagline">About Us</h6>
                                    <h3 className="sec-title__title">
                                        Our passion is childhood,
                                        <br />
                                        and we’re in kindergarten
                                    </h3>
                                </div>
                                <p className="about-one__content__text">
                                    Lorem Ipsum is simply dummy text of the printing and
                                    typesetting industry. Lorem Ipsum has been the industry's
                                    standard dummy text ever since the 1500s, when an unknown
                                    printer took a galley of type and scrambled it to make a type
                                    specimen book. It has survived not only five centuries, but
                                    also
                                </p>
                                <Link href="/about" className="kidearn-btn">
                                    <span>Learn More</span>
                                </Link>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="about-one__image">
                                <div
                                    className="about-one__image__one kidearn-tilt"
                                    data-tilt-options='{"glare":false,"maxglare":0,"maxtilt":5,"speed":700}'
                                >
                                    <Image
                                        src="/images/about-1-1.jpg"
                                        alt="kidearn"
                                        width={500}
                                        height={500}
                                        layout="responsive"
                                    />
                                </div>
                                <div
                                    className="about-one__image__border wow fadeInUp"
                                    data-wow-delay="200ms"
                                >
                                    <Image
                                        src="/images/about-1-border.jpg"
                                        alt="kidearn"
                                        width={500}
                                        height={500}
                                        layout="responsive"
                                    />
                                </div>
                                <div
                                    className="about-one__image__leaf kidearn-splax"
                                    data-para-options='{"orientation":"left","scale":1.5,"overflow":true}'
                                >
                                    <Image
                                        src="/images/about-1-leaf-rtl.png"
                                        alt="kidearn"
                                        width={300}
                                        height={300}
                                        layout="responsive"
                                    />
                                </div>
                                <div
                                    className="about-one__image__ball wow fadeInUp"
                                    data-wow-delay="100ms"
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
