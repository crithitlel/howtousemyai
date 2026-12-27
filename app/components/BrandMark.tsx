import type { Tool } from "@/lib/tools";
import FaviconImg from "./FaviconImg";

export default function BrandMark({tool,size=40}:{tool:Tool;size?:number}) {
  return <FaviconImg domain={tool.domain} alt={tool.name} size={size-12} />;
}
