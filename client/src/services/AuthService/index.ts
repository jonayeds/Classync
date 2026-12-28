"use server";

import { cookies } from "next/headers";
import { FieldValues } from "react-hook-form";
import { jwtDecode } from "jwt-decode";
import { IJwtDecodedUser } from "@/types/user";
import { IUserProfile } from "@/types/user";
import { config } from "@/config";

export const registerUser = async (data: FieldValues) => {
  try {
    const result = await fetch(`${config.server_url}/user/register-user`, {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const resultData = await result.json();
    if (resultData?.success) {
      (await cookies()).set("accessToken", resultData?.data?.accessToken);
    }
    return resultData;
  } catch (error) {
    console.log(error);
  }
};

export const loginUser = async (data: FieldValues) => {
  try {
    const result = await fetch(`${config.server_url}/user/login-user`, {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const resultData = await result.json();
    if (resultData?.success) {
      (await cookies()).set("accessToken", resultData?.data?.accessToken);
    }
    return resultData;
  } catch (error) {
    console.log(error);
  }
};

export const getUser = async () => {
  const accessToken = (await cookies()).get("accessToken")?.value;
  if (!accessToken) {
    return null;
  }
  const user = await fetch(`${config.server_url}/user/me`, {
    headers: {
      Authorization: accessToken as string,
    },
  });
  const userData = await user.json();
  return userData?.data;
};

export const getUserProfile = async (): Promise<IUserProfile | null> => {
  const accessToken = (await cookies()).get("accessToken")?.value;
  if (!accessToken) {
    return null;
  }

  const response = await fetch(`${config.server_url}/user/profile`, {
    headers: {
      Authorization: accessToken,
    },
    cache: "no-store",
  });
  const profileData = (await response.json()) as {
    success: boolean;
    message?: string;
    data: IUserProfile;
  };

  if (!response.ok || !profileData.success) {
    throw new Error(profileData.message ?? "Unable to load user profile");
  }

  return profileData.data;
};

export const getUserFromCookies = async () => {
  const token = (await cookies()).get("accessToken")?.value;
  if (!token) {
    return null;
  }
  const decodedToken = jwtDecode(token) as IJwtDecodedUser;
  return decodedToken;
};

export const logoutUser = async () => {
  (await cookies()).delete("accessToken");
};
