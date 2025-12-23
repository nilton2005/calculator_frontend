import type { Route } from "./+types/home";
import { CarbonOffsetPage } from "../pages/CarbonOffsetPage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Compensa tu Viaje" },
    { name: "description", content: "Calculadora de huella de carbono para vuelos" },
  ];
}

export default function Home() {
  return <CarbonOffsetPage />;
}
