'use client';

import './PrivacyPolicy.scss';
import { useFadeIn } from "@/hooks/useFadeIn";
import CopyOnly from "@/components/CopyOnly/CopyOnly";
import TextOnlyHero from "@/components/layout/TextOnlyHero/TextOnlyHero";
import content from './content';
import './PrivacyPolicy.scss'

export default function PrivacyPolicy({}) {
    const googleAnaRef = useFadeIn<HTMLDivElement>();
    const rightsRef = useFadeIn<HTMLDivElement>();
    const questionsRef = useFadeIn<HTMLDivElement>();

    return (
        <main>
            <TextOnlyHero
                styleOptions={{
                    variation: "center",
                }}
                {...content.hero}
            />

            <section
                ref={googleAnaRef}
                className="base_section google_ana-section"
                id="google_ana"
                aria-label="Google Analytics"
            >
                <CopyOnly
                    styleOptions={{
                        headingSize: "h4",
                        variation: "center",
                    }}
                    {...content.googleAnalytics}
                />
            </section>

            <section
                ref={rightsRef}
                className="base_section rights-section"
                id="rights"
                aria-label="Data Privacy Rights"
            >
                <CopyOnly
                    styleOptions={{
                        headingSize: "h4",
                        variation: "center",
                    }}
                    {...content.rights}
                />
            </section>

            {/* TODO: Contact Form Privacy 
            <section
                // ref={}
                className="base_section -section"
                id=""
                aria-label=""
            ></section> */}

            <section
                ref={questionsRef}
                id="privacy_questions"
                className="full-width privacy_questions-section"
                aria-label="Questions about Privacy"
            >
                <div className="section-inner">
                    <CopyOnly
                        styleOptions={{
                            headingSize: "h2",
                            variation: "center",
                        }}
                        {...content.questions}
                    />
                </div>
            </section>
        </main>
    );
}
