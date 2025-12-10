"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { CheckCircle, XCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function StatusBanner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const status = searchParams.get("status");
  const message = searchParams.get("message");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show banner if status exists
    if (status) {
      setIsVisible(true);
      // Optional: Auto-hide after 5 seconds
      const timer = setTimeout(() => {
        setIsVisible(false);
        // Clean up the URL
        router.replace("/my-bill");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [status, router]);

  if (!isVisible || !status) return null;

  return (
    <div
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md p-4 rounded-xl shadow-2xl flex items-center justify-between gap-3 animate-in slide-in-from-top-5 duration-300 border backdrop-blur-md ${
        status === "success"
          ? "bg-green-100/90 border-green-200 text-green-800 dark:bg-green-900/90 dark:border-green-800 dark:text-green-100"
          : "bg-red-100/90 border-red-200 text-red-800 dark:bg-red-900/90 dark:border-red-800 dark:text-red-100"
      }`}
    >
      <div className="flex items-center gap-3">
        {status === "success" ? (
          <CheckCircle size={20} />
        ) : (
          <XCircle size={20} />
        )}
        <div>
          <p className="font-bold text-sm">
            {status === "success" ? "Success!" : "Something went wrong"}
          </p>
          <p className="text-xs opacity-90">
            {status === "success"
              ? "Payment submitted for approval."
              : message || "Please try again."}
          </p>
        </div>
      </div>

      <button
        onClick={() => setIsVisible(false)}
        className="p-1 hover:bg-black/10 rounded-full transition"
      >
        <X size={16} />
      </button>
    </div>
  );
}
