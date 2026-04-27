"use client";

import { Toaster, toast, ToastBar } from "react-hot-toast";

export default function HollywoodToaster() {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={12}
      toastOptions={{
        duration: 4000,
        style: {
          background: "#111",
          color: "#00FF7F",
          fontWeight: "bold",
          fontSize: "16px",
          border: "1px solid #00FF7F",
          borderRadius: "12px",
          boxShadow: "0 0 20px #00FF7F80",
          overflow: "hidden",
        },
      }}
    >
      {(t) => (
        <ToastBar toast={t}>
          {({ icon, message }) => (
            <div
              className="relative flex items-center gap-3 p-3"
              onMouseEnter={() => toast.pause(t.id)}
              onMouseLeave={() => toast.resume(t.id)}
            >
              <span className="text-2xl">{icon}</span>
              <span className="flex-1">{message}</span>

              {/* پروگرس بار */}
              <div
                className="absolute bottom-0 left-0 h-1 bg-green-500"
                style={{
                  animation: `progressBar ${t.duration}ms linear forwards`,
                }}
              ></div>
            </div>
          )}
        </ToastBar>
      )}
    </Toaster>
  );
}
