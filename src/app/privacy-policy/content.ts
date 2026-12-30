import { contactEmail } from "../../data/contactItems";
import { ThreeButtonsArray } from "../../types/buttons";

const hero = {
    eyebrow: "Privacy Policy",
    header: "Privacy Policy",
    body: "<p>Nilex Industrial and Safety Supplies is a woman-owned, family-run business based in Mobile, AL. This page explains what data we collect and how we use it. <span class='subnote'>Last Updated: May 2026</span><p>",
    buttons: [
        {
            btnText: "Return to the Homepage",
            link: "/",
            target: "_self",
        },
    ] satisfies ThreeButtonsArray,
};

const googleAnalytics = {
    header: "Google Analytics",
    body: "<p>We use Google Analytics to understand how visitors find and use our website — things like pages visited and general traffic regions. This data is anonymous and can't be used to identify you personally. Google Analytics uses cookies to collect this information. You can opt out at any time using the <a href='https://tools.google.com/dlpage/gaoptout' target='_blank'>Google Analytics Opt-out Browser Add-on</a>.</p>",
};

const rights = {
    header: "Your Rights",
    body: `<p>You can request deletion of any personal information you've submitted at any time. Just email us at <a href='${contactEmail.link}'>${contactEmail.email}</a> and we'll take care of it.<p>`,
};

const questions = {
    header: "Questions About Our Policy?",
    body: `<p>Reach out directly at <a href='${contactEmail.link}'>${contactEmail.email}</a>.</p>`,
    buttons: [
        // {
        //     btnText: contactPhone.cta,
        //     link: contactPhone.link,
        //     target: "_blank",
        // },
        {
            btnText: contactEmail.cta,
            link: contactEmail.link,
            target: "_blank",
        },
    ] satisfies ThreeButtonsArray,
};

const contactForm = {
    header: "Contact Form",
    body: "When you fill out our contact form, we collect your name, email address, and message. That information is sent directly to our team by email so we can respond to your inquiry. We don't store it in a database or add you to any mailing list.",
};

const privacyContent = {
    hero: hero,
    googleAnalytics: googleAnalytics,
    rights: rights,
    questions: questions,
    contactForm: contactForm,
};

export default privacyContent;
