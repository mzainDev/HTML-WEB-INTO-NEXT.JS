"use client";

import Image from "next/image";

export default function TestimonialSection() {
    return (
        <section className="testimonial-one">
            <div
                className="testimonial-one__pen kidearn-splax"
                data-para-options='{"orientation":"left","scale":2.5,"overflow":true}'
            >
                <Image
                    src="/images/pen-rtl.png"
                    alt="kidearn"
                    width={150}
                    height={150}
                />
            </div>

            <div className="container">
                <div className="testimonial-one__area">
                    <div className="testimonial-one__bg"></div>

                    <div
                        className="testimonial-one__bg-shape kidearn-splax"
                        style={{ backgroundImage: "url(/images/testimonial-shape-1.png)" }}
                        data-para-options='{"orientation":"down","scale":1.5,"delay":".3","transition":"cubic-bezier(0,0,0,1)","overflow":true}'
                    ></div>

                    <div className="testimonial-one__star-left">
                        <Image
                            src="/images/star1.png"
                            alt="kidearn"
                            width={50}
                            height={50}
                        />
                    </div>
                    <div className="testimonial-one__star-right">
                        <Image
                            src="/images/star2.png"
                            alt="kidearn"
                            width={50}
                            height={50}
                        />
                    </div>

                    <div className="sec-title text-center">
                        <h6 className="sec-title__tagline">Testimonial</h6>
                        <h3 className="sec-title__title">
                            Parents' words are the key
                            <br />
                            to happy kids
                        </h3>
                    </div>

                    <div className="testimonial-one__carousel kidearn-owl__carousel owl-carousel owl-theme">
                        {/* Testimonial Item 1 */}
                        <div className="item">
                            <div className="testimonial-one__item">
                                <div className="testimonial-one__item__quote">
                                    Flexible Classes refers to the process of acquiring knowledge
                                    or skills through the use of digital technologies and the
                                    internet. Flexible Classes refers to the process...
                                </div>
                                <div className="testimonial-one__item__author">
                                    <Image
                                        src="/images/testi-author-1.png"
                                        alt="kidearn"
                                        width={50}
                                        height={50}
                                    />
                                    <h5 className="testimonial-one__item__author__name">
                                        Savannah Nguyen
                                    </h5>
                                    <p className="testimonial-one__item__author__designation">
                                        Martin’s Father
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Testimonial Item 2 */}
                        <div className="item">
                            <div className="testimonial-one__item">
                                <div className="testimonial-one__item__quote">
                                    Flexible Classes refers to the process of acquiring knowledge
                                    or skills through the use of digital technologies and the
                                    internet. Flexible Classes refers to the process...
                                </div>
                                <div className="testimonial-one__item__author">
                                    <Image
                                        src="/images/testi-author-2.png"
                                        alt="kidearn"
                                        width={50}
                                        height={50}
                                    />
                                    <h5 className="testimonial-one__item__author__name">
                                        Sarah Taylor
                                    </h5>
                                    <p className="testimonial-one__item__author__designation">
                                        Martin’s Mother
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
