import Navigation from "../components/v3/Navigation";
import SiteFooter from "../components/SiteFooter";
import Lab from "./Lab";

export const metadata = {
  title: "Local AI Lab",
  description: "Estimate memory for Qwen3, try Ollama, fine-tune with MLX and train a tiny character model in your browser.",
  alternates: { canonical: "/lab" },
};
export default function LabPage() {
  return <><Navigation section="/lab" /><Lab /><SiteFooter /></>;
}
