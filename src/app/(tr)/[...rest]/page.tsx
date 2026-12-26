import { notFound } from "next/navigation";

// Sends unknown addresses to this language's not-found page.
export default function Page() {
  notFound();
}
