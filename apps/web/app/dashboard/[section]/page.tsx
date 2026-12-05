import App1 from "@/components/ui/app-1";

export default async function DashboardSection({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return <App1 pageKey={section} />;
}
