import { ReceptionScreen } from "@/components/reception/reception-screen";

export const metadata = { title: "Ta surprise — FestiWish" };

export default async function ReceptionPage({
    searchParams,
}: {
    searchParams: Promise<{ creation?: string; received?: string }>;
}) {
    const { creation, received } = await searchParams;
    return <ReceptionScreen creationId={creation} receivedId={received} />;
}