import type { ContactEmail, ContactItem, ContactPhone } from "../types/contact";

const email: ContactEmail = {
    kind: "email",
    email: "mark@nilexindustrical.com",
    link: "mailto:mark@nilexindustrical.com",
    cta: "Send an Email",
};

const phone: ContactPhone = {
    kind: "phone",
    name: "Mark's Phone",
    phone: "(251) 458-9718",
    link: "tel:2514589718",
    cta: "Give Us a Call",
};

export { phone as contactPhone, email as contactEmail };

/** All contact items used across the site. */
export const CONTACT_ITEMS: ContactItem[] = [email];
