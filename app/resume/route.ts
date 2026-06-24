import { redirect } from "next/navigation";

export async function GET() {
  redirect("/resume.pdf");
}
