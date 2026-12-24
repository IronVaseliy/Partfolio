import { redirect } from "next/navigation";

// The website itself is a static HTML/CSS/JS project in /public/alpine-cafe.
// This route only forwards the preview to it.
export default function HomePage() {
  redirect("/alpine-cafe/index.html");
}
