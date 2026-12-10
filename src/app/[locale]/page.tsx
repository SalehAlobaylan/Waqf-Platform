import { setRequestLocale } from "next-intl/server";
import { LandingPage } from "@/components/landing/LandingPage";

export const revalidate = 86400;

type Props = {
    params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    return <LandingPage locale={locale} />;
}
