import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function MyProfilePage() {
  const user = await currentUser();
  
  if (!user) {
    redirect("/");
  }
  
  const username = user.username || user.id;
  redirect(`/user/${username}`);
}
