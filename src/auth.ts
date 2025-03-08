import { getServerSession } from "next-auth";
import { authOptions } from "@/pages/api/auth/[...nextauth]";

export const getSession = async () => {
  const session = await getServerSession(authOptions);
  return session;
}; 