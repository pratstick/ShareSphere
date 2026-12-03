import { getUser } from "@/sanity/lib/user/getUser";
import { redirect } from "next/navigation";

export default async function MyProfilePage() {
  // Profiles are keyed by the Sanity username (derived in getUser), not the
  // Clerk username, so resolve it through getUser before redirecting.
  const user = await getUser();

  if ("error" in user) {
    redirect("/");
  }

  redirect(`/user/${encodeURIComponent(user.username)}`);
}
