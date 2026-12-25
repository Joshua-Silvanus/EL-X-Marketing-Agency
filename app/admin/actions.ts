"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAdmin, signIn, signOut } from "@/lib/admin";
import { clientIp } from "@/lib/client-ip";
import { statuses, type Status } from "@/lib/inquiry";
import { deleteInquiry, setInquiryStatus, withinLimit } from "@/lib/store";

export async function login(_: string | null, form: FormData): Promise<string | null> {
  if (!(await withinLimit(`login:${clientIp(await headers())}`, 8, 900))) {
    return "Too many attempts. Try again in 15 minutes.";
  }
  if (!(await signIn(String(form.get("password") ?? "")))) return "That password is not correct.";
  redirect("/admin");
}

export async function logout() {
  await signOut();
  redirect("/admin");
}

export async function updateStatus(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const status = String(form.get("status"));
  if (!statuses.includes(status as Status)) return;
  await setInquiryStatus(String(form.get("id")), status as Status);
  revalidatePath("/admin");
}

export async function removeInquiry(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  await deleteInquiry(String(form.get("id")));
  revalidatePath("/admin");
}
