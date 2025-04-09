import { User as NextAuthUser } from "next-auth";

declare module "next-auth" {
  export interface User extends NextAuthUser {
    id: string,
    name: string,
    email: string,
    role: "USER" | "ADMIN" | null,
  }
}

