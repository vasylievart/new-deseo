import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "./lib/prisma";
import bcrypt from "bcryptjs"; // Import bcrypt for password comparison

import { userSchema } from "./lib/zod";
import {PrismaAdapter} from "@auth/prisma-adapter";
import { Adapter } from "next-auth/adapters";


export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma) as Adapter,
  session: {
    strategy: "jwt",
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "text", placeholder: "example@mail.com" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Please provide both email and password.");
        }

        try {
          const { email, password } = userSchema.parse(credentials);

          const user = await prisma.user.findUnique({
            where: { email },
          });


          if (!user || !user.password) {
            throw new Error("Invalid credentials.");
          }

          const passwordsMatch = await bcrypt.compare(password, user.password);
          if (!passwordsMatch) {
            throw new Error("Invalid credentials.");
          }

          return { id: user.id, name: user.fullName, email: user.email, role: user.role };
        } catch (error: any) {
          if (error.name === "ZodError") {
            const errorMessages = error.issues.map((issue: any) => issue.message).join(", ");
            throw new Error(`Invalid credentials: ${errorMessages}`);
          }
          if (error instanceof Error) {
            throw new Error(error.message);
          }
          throw new Error("Authentication failed. Please try again.");
        }
      },
    }),
  ],
  callbacks: {
    session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.name = token.name as string;
        session.user.email = token.email as string;
        session.user.role = token.role as "USER" | "ADMIN";
      }
      return session;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.role = user.role;
      }
      return token;
    },
    redirect({url, baseUrl}) {
      if (url === "/dashboard/user" || url === "/dashboard/admin") {

        if (url.startsWith(baseUrl)) return url;
        return url;

      }
      return baseUrl;


    },
  },
  pages: {
    signIn: "/",
  },
});


