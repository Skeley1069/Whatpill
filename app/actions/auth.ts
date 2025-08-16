"use server"

import { z } from "zod"
import { createUser, authenticateUser, createSession, destroySession } from "@/lib/auth"
import { redirect } from "next/navigation"

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
})

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
})

export async function signup(formData: FormData) {
  const rawData = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  }

  const validatedData = signupSchema.safeParse(rawData)

  if (!validatedData.success) {
    return {
      success: false,
      message: validatedData.error.errors[0].message,
    }
  }

  const { name, email, password } = validatedData.data

  try {
    const user = await createUser(name, email, password)

    if (!user) {
      return {
        success: false,
        message: "User with this email already exists",
      }
    }

    await createSession(user)

    return {
      success: true,
      message: "Account created successfully!",
    }
  } catch (error) {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    }
  }
}

export async function login(formData: FormData) {
  const rawData = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  }

  const validatedData = loginSchema.safeParse(rawData)

  if (!validatedData.success) {
    return {
      success: false,
      message: validatedData.error.errors[0].message,
    }
  }

  const { email, password } = validatedData.data

  try {
    const user = await authenticateUser(email, password)

    if (!user) {
      return {
        success: false,
        message: "Invalid email or password",
      }
    }

    await createSession(user)

    return {
      success: true,
      message: "Logged in successfully!",
    }
  } catch (error) {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    }
  }
}

export async function logout() {
  await destroySession()
  redirect("/")
}
