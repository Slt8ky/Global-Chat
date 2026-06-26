import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { UserData } from "./types";
import { UserResponse } from "@supabase/supabase-js";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function extractUser(userResponse: UserResponse): UserData | null {
  const { data: { user } } = userResponse;

  if (user) {
    const { id, user_metadata } = user;
    const { email, name, picture } = extractUserMetaData(user_metadata);
    return { id, email, name, picture };
  }

  return null;
}

export function extractUserMetaData(user_metadata: Record<string, any>) {
  const { email, name, picture } = user_metadata;
  return { email, name, picture };
}