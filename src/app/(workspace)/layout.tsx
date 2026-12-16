import { AppShell } from "@/components/app-shell";
import { getViewer } from "@/lib/session";

// Workspace pages query the current learner's data, which is only available at request time.
export const dynamic = "force-dynamic";

export default async function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const viewer = await getViewer();

  return <AppShell viewer={viewer}>{children}</AppShell>;
}
