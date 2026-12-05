import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthForm } from "@/components/Auth-form";
import { useAuthStore } from "@/Store/auth/authStore";

export default function RegisterPage() {
  const { authUser } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (authUser) {
      navigate("/");
    }
  }, [authUser, navigate]);

  return (
    <div className="flex min-h-dvh w-full items-center justify-center overflow-x-hidden bg-light-surface p-gutter-md sm:p-page-margin">
      <div className="w-full max-w-md">
        <AuthForm type="signup" />
      </div>
    </div>
  );
}
