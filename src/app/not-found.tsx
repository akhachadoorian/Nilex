'use client';

import TextOnlyHero from "@/components/layout/TextOnlyHero/TextOnlyHero";

export default function NotFound() {
    return (
        <main>
            <TextOnlyHero
                styleOptions={{ variation: "center", theme: "dark-orange" }}
                eyebrow="404 — Page Not Found"
                header="Nothing Here"
                body="The page you're looking for doesn't exist. It may have been moved or the URL might be wrong."
                buttons={[
                    { btnText: "Back to Home", link: "/" },
                ]}
            />
        </main>
    );
}
