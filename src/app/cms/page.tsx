import { NAV_DATA } from "@/components/Layouts/sidebar/data";
import { redirect } from "next/navigation";

export default function CMSPage() {
 // Find the CMS item in all sections
  const cmsMenu = NAV_DATA
    .flatMap((section) => section.items) 
    .find((item) => item.title === "CMS");

  // Redirect to first child if exists, otherwise fallback
  const firstChildUrl = cmsMenu?.items?.[0]?.url || "/";

    redirect(firstChildUrl);
}
