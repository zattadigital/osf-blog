import type { NextAuthConfig } from "next-auth";
import type { JWT } from "next-auth/jwt";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { User } from "@prisma/client";

interface AuthUser {
  id: string;
  email: string;
  name: string;
  image: string | null;
}

export const authConfig = {
  providers: [
    Credentials({
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email as string,
          },
        }) as (User & { password: string | null });

        if (!user?.password) return null;

        const isPasswordValid = await bcrypt.compare(
          credentials.password as string,
          user.password
        );

        if (!isPasswordValid) return null;

        return {
          id: user.id,
          email: user.email || "",
          name: user.name || "",
          image: user.image || null,
        } as AuthUser;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const u = user as AuthUser;
        return {
          ...token,
          id: u.id,
          email: u.email,
          name: u.name,
          picture: u.image,
        };
      }
      return token;
    },
    async session({ token, session }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.email = token.email || "";
        session.user.name = token.name || "";
        session.user.image = token.picture || null;
      }
      return session;
    },
  },
  trustHost: true,
  session: { strategy: "jwt" },
} satisfies NextAuthConfig; 