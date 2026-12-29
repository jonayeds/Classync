"use server";

import { config } from "@/config";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { FieldValues } from "react-hook-form";

export const uploadClassroomContent = async (payload: FieldValues) => {
  const token = (await cookies()).get("accessToken")?.value;
  const result = await fetch(`${config.server_url}/content`, {
    method: "POST",
    headers: {
      Authorization: token as string,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  revalidateTag("content", "max");
  return result.json();
};
