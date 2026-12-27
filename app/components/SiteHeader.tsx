import Navigation from "./v3/Navigation";

export default function SiteHeader({ active }: { active?: string }) {
  return <Navigation section={active || "info"} />;
}
