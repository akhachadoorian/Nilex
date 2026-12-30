import type { ContactEmail, ContactItem } from "../types/contact";

const email: ContactEmail = {
    kind: "email",
    email: "mark@nilexindustrial.com",
    link: "mailto:mark@nilexindustrial.com",
    cta: "Send an Email",
};

export { email as contactEmail };

/** All contact items used across the site. */
export const CONTACT_ITEMS: ContactItem[] = [email];
