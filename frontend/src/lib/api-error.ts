import axios from "axios";

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail;

    if (typeof detail === "string") {
      return detail;
    }

    if (Array.isArray(detail)) {
      return detail
        .map((item) => {
          if (item && typeof item === "object" && "msg" in item) {
            return String((item as { msg: string }).msg);
          }
          return String(item);
        })
        .join("; ");
    }

    if (error.code === "ECONNABORTED") {
      return "Request timed out. The AI is still generating — try again.";
    }

    if (error.message === "Network Error" || !error.response) {
      return "Cannot reach the backend API. Check that the server is running and NEXT_PUBLIC_API_URL is correct.";
    }

    return error.message || fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}
