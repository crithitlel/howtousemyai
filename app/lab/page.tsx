import Navigation from "../components/v3/Navigation";
import SiteFooter from "../components/SiteFooter";
import Lab from "./Lab";

export const metadata = {
  title: "Local AI Lab",
  description: "Choose a local model for your hardware, test its answers, build a personal wiki and learn when to fine-tune. Train a small character model in your browser.",
  alternates: { canonical: "/lab" },
};
export default function LabPage() {
  return <><Navigation section="/lab" /><Lab /><SiteFooter /></>;
}
