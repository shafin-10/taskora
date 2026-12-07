/**
 * Extracts a clean user-facing error message from Taskora backend ApiError responses:
 * { success: false, message: string, errors: Array<Record<string, string>> }
 */
export function getApiErrorMessage(error, fallback = "Something went wrong") {
  const data = error?.response?.data;

  if (data) {
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      const firstError = data.errors[0];
      if (typeof firstError === "string") return firstError;
      if (firstError && typeof firstError === "object") {
        const firstValue = Object.values(firstError)[0];
        if (typeof firstValue === "string") return firstValue;
      }
    }

    if (typeof data.message === "string" && data.message.trim().length > 0) {
      return data.message;
    }
  }

  if (error?.message === "Network Error") {
    return "Cannot reach the server. Make sure the backend is running.";
  }

  return error?.message || fallback;
}
