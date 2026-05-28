import type { Metadata } from 'next';
import PrivacyPolicy from './PrivacyPolicy';

export const metadata: Metadata = {
    title: 'Privacy Policy | Nilex Industrial',
    description: 'Learn how Nilex Industrial collects and uses data on this website.',
    robots: 'noindex, nofollow',
};

export default function Page() {
    return <PrivacyPolicy />;
}
