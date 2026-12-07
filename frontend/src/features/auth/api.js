import { apiClient } from "@/lib/axios";

export async function registerApi(payload) {
  const { data } = await apiClient.post("/auth/register", payload);
  return data;
}

export async function loginApi(payload) {
  const { data } = await apiClient.post("/auth/login", payload);
  return data;
}

export async function logoutApi() {
  const { data } = await apiClient.post("/auth/logout");
  return data;
}

export async function getCurrentUserApi() {
  const { data } = await apiClient.get("/auth/current-user");
  return data;
}

export async function refreshTokenApi() {
  const { data } = await apiClient.post("/auth/refresh-token");
  return data;
}

export async function verifyEmailApi(verificationToken) {
  const { data } = await apiClient.get(
    `/auth/verify-email/${encodeURIComponent(verificationToken)}`,
  );
  return data;
}

export async function forgotPasswordApi(payload) {
  const { data } = await apiClient.post("/auth/forgot-password", payload);
  return data;
}

export async function resetPasswordApi({ resetToken, newPassword }) {
  const { data } = await apiClient.post(
    `/auth/reset-password/${encodeURIComponent(resetToken)}`,
    { newPassword },
  );
  return data;
}

export async function resendEmailVerificationApi() {
  const { data } = await apiClient.post("/auth/resend-email-verification");
  return data;
}

export async function changePasswordApi(payload) {
  const { data } = await apiClient.post("/auth/change-password", payload);
  return data;
}

export async function updateAvatarApi(file) {
  const formData = new FormData();
  formData.append("avatar", file);
  const { data } = await apiClient.patch("/auth/avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}
