import { Invitation } from "@/invitation/Invitation";
import { demoContent } from "@/invitation/content.example";

export const metadata = {
  title: `Mis XV años · ${demoContent.honoree.name}`,
  description: "Estás invitado a celebrar conmigo. Toca para abrir.",
};

export default function DemoPage() {
  return <Invitation content={demoContent} />;
}
