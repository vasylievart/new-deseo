"use server";

import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";
import { signIn } from "@/auth";

const register = async (formData: FormData) => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    throw new Error("Please fill all fields");
  }

  const existingUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existingUser) throw new Error("User already exists");

  const hashPassword = await hash(password, 10);

  try {
    const newUser = await prisma.user.create({
      data: {
        email: email as string,
        password: hashPassword as string,
      },
    });

  

    await signIn("credentials", {
      email: newUser.email,
      password: password,
      redirect: false,
     
    });

    
  
  } catch (error) {
      throw new Error("Failed to register user"); 
  }
};

export { register };