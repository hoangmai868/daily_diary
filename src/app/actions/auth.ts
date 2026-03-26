"use server";

import { z } from "zod";

import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { clearSessionCookie, setSessionCookie } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

const registerSchema = z.object({
  email: z.string().email("Email không hợp lệ."),
  password: z.string().min(6, "Mật khẩu cần ít nhất 6 ký tự."),
});

const loginSchema = z.object({
  email: z.string().email("Email không hợp lệ."),
  password: z.string().min(1, "Vui lòng nhập mật khẩu."),
});

export interface AuthState {
  success: boolean;
  message: string;
}

export async function registerAction(_prevState: AuthState, formData: FormData): Promise<AuthState> {
  const payload = {
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    password: String(formData.get("password") ?? ""),
  };

  const parsed = registerSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ.",
    };
  }

  const existing = await prisma.user.findUnique({
    where: { email: parsed.data.email },
    select: { id: true },
  });

  if (existing) {
    return { success: false, message: "Email đã được sử dụng." };
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const user = await prisma.user.create({
    data: {
      email: parsed.data.email,
      passwordHash,
    },
    select: { id: true },
  });

  await setSessionCookie(user.id);
  return { success: true, message: "Đăng ký thành công." };
}

export async function loginAction(_prevState: AuthState, formData: FormData): Promise<AuthState> {
  const payload = {
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    password: String(formData.get("password") ?? ""),
  };

  const parsed = loginSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ.",
    };
  }

  const user = await prisma.user.findUnique({
    where: { email: parsed.data.email },
    select: { id: true, passwordHash: true },
  });

  if (!user) {
    return { success: false, message: "Email hoặc mật khẩu không đúng." };
  }

  const isValid = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!isValid) {
    return { success: false, message: "Email hoặc mật khẩu không đúng." };
  }

  await setSessionCookie(user.id);
  return { success: true, message: "Đăng nhập thành công." };
}

export async function logoutAction(): Promise<void> {
  await clearSessionCookie();
}
