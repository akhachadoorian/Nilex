"use client";
import { EnvelopeIcon, LinkIcon, PhoneIcon } from "@phosphor-icons/react";

import "./Footer.scss";
import { useFadeInChildren } from "@/hooks/useFadeIn";
import { CONTACT_ITEMS } from "@/data/contactItems";
import { LenisLink } from "@/utils/LenisLink";

function Footer({}) {
    const copyrightYear = new Date().getFullYear();
    // const ref = useFadeIn<HTMLDivElement>();

    const ref = useFadeInChildren<HTMLDivElement>(".mwc-animate", {
        stagger: 0.15,
        y: 24,
    });

    return (
        <footer ref={ref}>
            <div className="footer-wrapper">
                <div className="footer_left mwc-animate">
                    <div className="logo-holder img-holder">
                        <img src={"/assets/WhiteLogo.svg"} alt="Nilex Logo" />
                    </div>
                </div>

                <div className="footer_right">
                    <div className="footer_right-upper mwc-animate">
                        <p className="footer_right-contact_text heading-xs">
                            Get in Touch
                        </p>
                        <div className="footer_right-contact_links mwc-animate">
                            {CONTACT_ITEMS.map((c, idx) => {
                                const IconComponent =
                                    c.kind === "phone"
                                        ? PhoneIcon
                                        : c.kind === "email"
                                          ? EnvelopeIcon
                                          : LinkIcon;

                                const text =
                                    c.kind === "phone"
                                        ? c.phone
                                        : c.kind === "email"
                                          ? c.email
                                          : c.link;

                                return (
                                    <LenisLink
                                        key={idx}
                                        href={c.link}
                                        className="contact_link"
                                    >
                                        <div className="hex_icon">
                                            <IconComponent
                                                color="var(--stone-000)"
                                                size={22}
                                            />
                                        </div>

                                        <p className="">{text}</p>
                                    </LenisLink>
                                );
                            })}
                        </div>
                    </div>

                    <div className="footer_right-lower mwc-animate">
                        <p className="body-s">
                            Copyright {copyrightYear} by Nilex Industrial
                        </p>

                        <LenisLink
                            href={"/privacy-policy"}
                            target="_self"
                            className="footer_right-lower-link"
                        >
                            <p className="body-s">Privacy Policy</p>
                        </LenisLink>

                        <LenisLink
                            href={"https://akhachadoorian.github.io/Resume/"}
                            target="_blank"
                            className="footer_right-lower-link"
                        >
                            <p className="body-s">
                                Designed & Developed by Alex Khachadoorian
                            </p>
                        </LenisLink>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
