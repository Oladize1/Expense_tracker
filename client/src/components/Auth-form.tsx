import { useState, type ComponentProps, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/Store/auth/authStore";

interface AuthFormProps extends ComponentProps<"div"> {
  type?: "login" | "signup";
}

export function AuthForm({
  className,
  type = "login",
  ...props
}: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const { login, register, isLoading, error } = useAuthStore();

  const isSignup = type === "signup";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password.trim()) {
      setValidationError("Email and password are required.");
      return;
    }

    if (password.length < 8) {
      setValidationError("Password must be at least 8 characters long.");
      return;
    }

    const success = isSignup
      ? await register({ email: trimmedEmail, password })
      : await login({ email: trimmedEmail, password });

    if (success) {
      setEmail("");
      setPassword("");
    }
  };

  const displayError = validationError || error;

  return (
    <div className={cn("flex flex-col gap-gutter-lg", className)} {...props}>
      <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md shadow-[0_20px_48px_-12px_rgba(33,26,21,0.10)] sm:p-gutter-lg">
        <header className="mb-gutter-md flex flex-col gap-gutter-sm sm:mb-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <BrandLogo className="h-10 w-10" />
            <span className="font-body text-label-md uppercase tracking-wider text-light-on-surface-variant">
              Ledger &amp; Ochre
            </span>
          </div>
          <h1 className="font-headline text-headline-md text-light-on-surface">
            {isSignup ? "Create your ledger" : "Sign in to your ledger"}
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {isSignup
              ? "Enter your email and a password to start tracking expenses."
              : "Enter your credentials to view your expense management report."}
          </p>
        </header>

        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="flex flex-col gap-gutter-md"
          noValidate
        >
          {displayError && (
            <div
              role="alert"
              className="break-words rounded-[12px] border border-light-error/30 bg-light-error-container px-gutter-md py-2.5 font-body text-body-sm text-light-on-error-container"
            >
              {displayError}
            </div>
          )}

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              Email
            </span>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-[12px] border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant outline-none transition-colors duration-state-change focus:border-light-primary focus:bg-light-surface-container-lowest focus:ring-1 focus:ring-light-primary"
              required
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              Password
            </span>
            <input
              id="password"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-[12px] border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant outline-none transition-colors duration-state-change focus:border-light-primary focus:bg-light-surface-container-lowest focus:ring-1 focus:ring-light-primary"
              required
            />
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-gutter-xs inline-flex w-full items-center justify-center rounded-full bg-light-primary px-gutter-lg py-3 font-body text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-60"
          >
            {isLoading
              ? isSignup
                ? "Creating account..."
                : "Signing in..."
              : isSignup
                ? "Create account"
                : "Log in"}
          </button>

          <p className="pt-gutter-xs text-center font-body text-body-sm text-light-on-surface-variant">
            {isSignup ? (
              <>
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-medium text-light-primary underline underline-offset-4 hover:text-light-primary-container"
                >
                  Log in
                </Link>
              </>
            ) : (
              <>
                Don&apos;t have an account?{" "}
                <Link
                  to="/signup"
                  className="font-medium text-light-primary underline underline-offset-4 hover:text-light-primary-container"
                >
                  Sign up
                </Link>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
