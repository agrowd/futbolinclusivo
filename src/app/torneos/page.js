import TorneosClient from "./TorneosClient";
import { getAndarLiveData } from "@/lib/andar-live";

export const revalidate = 60;

export const metadata = {
  title: "Torneos y Competencias en Vivo | Fútbol Inclusivo",
  description:
    "Consultá en tiempo real fixtures, tablas de posiciones, resultados, campeones y goleadores de la Liga Inclusiva y la Superliga AFA conectados a Andar IA.",
};

export default async function TorneosPage() {
  const initialLiveData = await getAndarLiveData({ revalidate: 60 });
  return <TorneosClient initialLiveData={initialLiveData} />;
}
