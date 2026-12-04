import { Invitation } from "@/invitation/Invitation";
import { demoContent } from "@/invitation/content.example";
import { MotionCheck } from "./MotionCheck";

export const metadata = {
  title: `Mis XV años · ${demoContent.honoree.name}`,
  description: "Estás invitado a celebrar conmigo. Toca para abrir.",
};

export default function DemoPage() {
  return (
    <Invitation content={demoContent}>
      {/* Provisional (Paso 1.4); las escenas reales lo irán reemplazando */}
      <MotionCheck />
    </Invitation>
  );
}
