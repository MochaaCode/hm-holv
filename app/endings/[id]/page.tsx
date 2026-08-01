import { notFound } from "next/navigation";
import { endingsData } from "@/data/eventsEndings";
import EndingDetailView from "@/components/endings/EndingDetailView";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EndingDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const ending = endingsData.find((item) => item.id === resolvedParams.id);

  if (!ending) {
    notFound();
  }

  return <EndingDetailView ending={ending} />;
}
