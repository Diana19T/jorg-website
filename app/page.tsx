import { redirect } from "next/navigation";
import { ROUTES } from "@/components/routes";

// No home page design yet: the logo and "/" lead to New Arrivals.
export default function Page() {
  redirect(ROUTES.newArrivals);
}
