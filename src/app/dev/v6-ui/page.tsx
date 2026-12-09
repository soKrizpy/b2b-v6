import { notFound } from "next/navigation";
import V6UiShowcase from "./showcase";

export const dynamic = "force-dynamic";

export default function V6UiDevPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <V6UiShowcase />;
}
