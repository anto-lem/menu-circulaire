import { redirect } from "next/navigation";
import { semaineCourante } from "@/lib/semaines";

/** /semaine mène toujours à la semaine en cours. */
export default function Page() {
  redirect(`/semaine/${semaineCourante().slug}`);
}
