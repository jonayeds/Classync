import { config } from "@/config";
import { cookies } from "next/headers";

export const getClassroomContents = async (classroomId: string) => {
  const token = (await cookies()).get("accessToken")?.value;
  const res = await fetch(
    `${config.server_url}/content/classroom/${classroomId}`,
    {
      method: "GET",
      headers: {
        Authorization: token as string,
      },
      next: {
        tags: ["content"],
      },
    }
  );
  const result = await res.json();
  return result;
};

export const getASingleContent = async (contentId: string) => {
  const token = (await cookies()).get("accessToken")?.value;
  const res = await fetch(`${config.server_url}/content/${contentId}`, {
    method: "GET",
    headers: {
      Authorization: token as string,
    },
  });
  const result = await res.json();
  return result;
};
