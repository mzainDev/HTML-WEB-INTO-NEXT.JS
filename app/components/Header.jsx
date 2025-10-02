import React from "react";
import Link from "next/link";

const Header = () => {
    return (
        <div className="page-wrapper">
            <div className="topbar-one">
                <div className="container-fluid">
                    <div className="topbar-one__inner">
                        <div className="topbar-one__left">
                            <div className="topbar-one__social">
                                <Link href="https://twitter.com">
                                    <i className="fab fa-twitter" aria-hidden="true"></i>
                                    <span className="sr-only">Twitter</span>
                                </Link>
                                <Link href="https://facebook.com">
                                    <i className="fab fa-facebook" aria-hidden="true"></i>
                                    <span className="sr-only">Facebook</span>
                                </Link>
                                <Link href="https://pinterest.com">
                                    <i className="fab fa-pinterest-p" aria-hidden="true"></i>
                                    <span className="sr-only">Pinterest</span>
                                </Link>
                                <Link href="https://instagram.com">
                                    <i className="fab fa-instagram" aria-hidden="true"></i>
                                    <span className="sr-only">Instagram</span>
                                </Link>
                            </div>
                            <p className="topbar-one__text">Mon to Sat: 8.00 am - 7.00 pm</p>
                        </div>
                        <ul className="list-unstyled topbar-one__info">
                            <li className="topbar-one__info__item">
                                <i className="fas fa-map-marker topbar-one__info__icon"></i>
                                <Link href="#">30 Commercial Road Fratton, Australia</Link>
                            </li>
                            <li className="topbar-one__info__item">
                                <i className="fas fa-envelope topbar-one__info__icon"></i>
                                <Link href="mailto:kidearn@envato.com">kidearn@envato.com</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <header className="main-header sticky-header sticky-header--normal">
                <div className="container-fluid">
                    <div className="main-header__inner">
                        <div className="main-header__logo">
                            <Link href="/">
                                <img src="/images/logo-dark.png" alt="Kidearn HTML" width="160" />
                            </Link>
                        </div>

                        <nav className="main-header__nav main-menu">
                            <ul className="main-menu__list">
                                {/* Home */}
                                <li className="dropdown megamenu">
                                    <Link href="/">Home</Link>
                                    <ul>
                                        <li>
                                            <section className="home-showcase">
                                                <div className="container">
                                                    <div className="home-showcase__inner">
                                                        <div className="row">
                                                            {/* Showcase cards */}
                                                            {[
                                                                { img: "home-showcase-1.jpg", multi: "/", one: "/one-page", title: "Homepage 01" },
                                                                { img: "home-showcase-2.jpg", multi: "/index-2", one: "/index-2/one-page", title: "Homepage 02" },
                                                                { img: "home-showcase-3.jpg", multi: "/index-3", one: "/index-3/one-page", title: "Homepage 03" },
                                                                { img: "home-showcase-4.jpg", multi: "/index-4", one: "/index-4/one-page", title: "Homepage 04" },
                                                            ].map((item, idx) => (
                                                                <div className="col-md-6 col-lg-3" key={idx}>
                                                                    <div className="demo-one__card">
                                                                        <div className="demo-one__image">
                                                                            <img src={`/images/${item.img}`} alt="" />
                                                                            <div className="demo-one__btns">
                                                                                <Link href={item.multi} className="kidearn-btn demo-one__btn">
                                                                                    <span>Multi Page</span>
                                                                                </Link>
                                                                                <Link href={item.one} className="kidearn-btn demo-one__btn">
                                                                                    <span>One Page</span>
                                                                                </Link>
                                                                            </div>
                                                                        </div>
                                                                        <div className="demo-one__content">
                                                                            <h3 className="demo-one__title">
                                                                                <Link href={item.multi}>{item.title}</Link>
                                                                            </h3>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </section>
                                        </li>
                                    </ul>
                                </li>

                                {/* Static Menu Items */}
                                <li><Link href="/about">About</Link></li>

                                {/* Pages */}
                                <li className="dropdown">
                                    <Link href="#">Pages</Link>
                                    <ul>
                                        <li><Link href="/team">Our teacher</Link></li>
                                        <li><Link href="/team-carousel">Teacher carousel</Link></li>
                                        <li><Link href="/team-details">Teacher details</Link></li>
                                        <li><Link href="/pricing">Pricing tables</Link></li>
                                        <li className="dropdown">
                                            <Link href="#">Gallery</Link>
                                            <ul>
                                                <li><Link href="/gallery-filter">Gallery filter</Link></li>
                                                <li><Link href="/gallery-grid">Gallery grid</Link></li>
                                                <li><Link href="/gallery-carousel">Gallery carousel</Link></li>
                                            </ul>
                                        </li>
                                        <li><Link href="/faq">FAQs</Link></li>
                                        <li><Link href="/login">Login</Link></li>
                                        <li><Link href="/404">404 error</Link></li>
                                    </ul>
                                </li>

                                {/* Events */}
                                <li className="dropdown">
                                    <Link href="#">Events</Link>
                                    <ul>
                                        <li><Link href="/events-grid">Events grid</Link></li>
                                        <li><Link href="/events-carousel">Events carousel</Link></li>
                                        <li><Link href="/events-details">Events details</Link></li>
                                    </ul>
                                </li>

                                {/* Programs */}
                                <li className="dropdown">
                                    <Link href="#">Programs</Link>
                                    <ul>
                                        <li><Link href="/programs-grid">Programs grid</Link></li>
                                        <li><Link href="/programs-carousel">Programs carousel</Link></li>
                                        <li><Link href="/programs-d-toddler">Toddler program</Link></li>
                                        <li><Link href="/programs-d-preschool">Preschool program</Link></li>
                                        <li><Link href="/programs-d-kindergarten">Kindergarten program</Link></li>
                                        <li><Link href="/programs-d-flex-care">Flex-care program</Link></li>
                                        <li><Link href="/programs-d-art">Art program</Link></li>
                                        <li><Link href="/programs-d-discipline">Discipline program</Link></li>
                                    </ul>
                                </li>

                                {/* Shop */}
                                <li className="dropdown">
                                    <Link href="#">Shop</Link>
                                    <ul className="sub-menu">
                                        <li className="dropdown">
                                            <Link href="#">Products</Link>
                                            <ul className="sub-menu">
                                                <li><Link href="/products">No sidebar</Link></li>
                                                <li><Link href="/products-left">Left sidebar</Link></li>
                                                <li><Link href="/products-right">Right sidebar</Link></li>
                                            </ul>
                                        </li>
                                        <li><Link href="/products-carousel">Products carousel</Link></li>
                                        <li><Link href="/product-details">Product details</Link></li>
                                        <li><Link href="/cart">Cart</Link></li>
                                        <li><Link href="/checkout">Checkout</Link></li>
                                    </ul>
                                </li>

                                {/* News */}
                                <li className="dropdown">
                                    <Link href="#">News</Link>
                                    <ul className="sub-menu">
                                        <li className="dropdown">
                                            <Link href="#">News grid</Link>
                                            <ul className="sub-menu">
                                                <li><Link href="/blog-grid">No sidebar</Link></li>
                                                <li><Link href="/blog-grid-left">Left sidebar</Link></li>
                                                <li><Link href="/blog-grid-right">Right sidebar</Link></li>
                                            </ul>
                                        </li>
                                        <li className="dropdown">
                                            <Link href="#">News list</Link>
                                            <ul className="sub-menu">
                                                <li><Link href="/blog-list">No sidebar</Link></li>
                                                <li><Link href="/blog-list-left">Left sidebar</Link></li>
                                                <li><Link href="/blog-list-right">Right sidebar</Link></li>
                                            </ul>
                                        </li>
                                        <li><Link href="/blog-carousel">News carousel</Link></li>
                                        <li className="dropdown">
                                            <Link href="#">News details</Link>
                                            <ul className="sub-menu">
                                                <li><Link href="/blog-details">No sidebar</Link></li>
                                                <li><Link href="/blog-details-left">Left sidebar</Link></li>
                                                <li><Link href="/blog-details-right">Right sidebar</Link></li>
                                            </ul>
                                        </li>
                                    </ul>
                                </li>

                                {/* Contact */}
                                <li><Link href="/contact">Contact</Link></li>
                            </ul>
                        </nav>

                        {/* Header right */}
                        <div className="main-header__right">
                            <div className="mobile-nav__btn mobile-nav__toggler">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                            <Link className="main-header__call" href="tel:303555-0105">
                                <i className="icon-call main-header__call__icon"></i>
                                <span className="main-header__call__content">
                                    <span className="main-header__call__number">(303) 555-0105</span>
                                    <span className="main-header__call__text">Call to Questions</span>
                                </span>
                            </Link>
                            <Link href="/contact" className="kidearn-btn main-header__btn">
                                <span>Book a Visit</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>
        </div>
    );
};

export default Header;
