import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router";
import { toast } from "sonner";
import {
  changePasswordApi,
  forgotPasswordApi,
  loginApi,
  logoutApi,
  registerApi,
  resendEmailVerificationApi,
  resetPasswordApi,
  updateAvatarApi,
  verifyEmailApi,
} from "@/features/auth/api";
import { useAuthStore } from "@/stores/auth.store";
import { getApiErrorMessage } from "@/utils/api-error";

export function useLogin() {
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();
  const location = useLocation();

  return useMutation({
    mutationFn: loginApi,
    onSuccess: (response) => {
      const user = response?.data?.user;
      if (user) {
        setUser(user);
      }
      toast.success(response?.message || "Signed in successfully");
      const redirectTo = location.state?.from?.pathname || "/app/dashboard";
      navigate(redirectTo, { replace: true });
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to sign in"));
    },
  });
}

export function useRegister() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: registerApi,
    onSuccess: (response) => {
      toast.success(
        response?.message ||
          "Account created! Check your email to verify your account.",
      );
      navigate("/login", { replace: true });
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to create account"));
    },
  });
}

export function useLogout() {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: logoutApi,
    onSuccess: (response) => {
      clearAuth();
      queryClient.clear();
      toast.success(response?.message || "Signed out successfully");
      navigate("/login", { replace: true });
    },
    onError: (error) => {
      // Clear local session even if server cookie was already invalid
      clearAuth();
      queryClient.clear();
      toast.error(getApiErrorMessage(error, "Signed out locally"));
      navigate("/login", { replace: true });
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: forgotPasswordApi,
    onSuccess: (response) => {
      toast.success(response?.message || "Password reset email has been sent");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to send reset link"));
    },
  });
}

export function useResetPassword() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: resetPasswordApi,
    onSuccess: (response) => {
      toast.success(response?.message || "Password reset successfully");
      navigate("/login", { replace: true });
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to reset password"));
    },
  });
}

export function useVerifyEmail() {
  return useMutation({
    mutationFn: verifyEmailApi,
  });
}

export function useResendVerification() {
  return useMutation({
    mutationFn: resendEmailVerificationApi,
    onSuccess: (response) => {
      toast.success(
        response?.message || "Verification email has been resent",
      );
    },
    onError: (error) => {
      toast.error(
        getApiErrorMessage(error, "Failed to resend verification email"),
      );
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: changePasswordApi,
    onSuccess: (response) => {
      toast.success(response?.message || "Password changed successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to change password"));
    },
  });
}

export function useUpdateAvatar() {
  const setUser = useAuthStore((state) => state.setUser);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAvatarApi,
    onSuccess: (response) => {
      if (response?.data) {
        setUser(response.data);
      }
      queryClient.invalidateQueries({ queryKey: ["members"] });
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success(response?.message || "Profile picture updated");
    },
    onError: (error) => {
      toast.error(
        getApiErrorMessage(error, "Failed to update profile picture"),
      );
    },
  });
}
