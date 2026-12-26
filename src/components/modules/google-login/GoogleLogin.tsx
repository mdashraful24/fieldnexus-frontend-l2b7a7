"use client";

import {
  type CredentialResponse,
  type MomentListener,
  useGoogleOneTapLogin,
} from "@react-oauth/google";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useGoogleOAuth, useRedirectToDashboard } from "@/hooks";
import { getApiErrorMessage } from "@/lib/apiError";

export default function GoogleLoginComponent() {
  if (!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID) {
    return null;
  }

  return <GoogleLoginButton />;
}

function GoogleLoginButton() {
  const [promptRequested, setPromptRequested] = useState(false);
  const { mutate: googleLogin, isPending } = useGoogleOAuth();
  const { redirectToDashboard, isRedirecting } = useRedirectToDashboard();
  const isBusy = isPending || isRedirecting;

  const handleGoogleLoginSuccess = (credentialResponse: CredentialResponse) => {
    setPromptRequested(false);
    const idToken = credentialResponse.credential;

    if (!idToken) {
      toast.add({
        title: "Google Login Failed",
        description:
          "Something went wrong with Google login. Please try again.",
        type: "error",
      });
      return;
    }

    googleLogin(
      {
        idToken,
      },
      {
        onSuccess: async () => {
          toast.add({
            title: "Google Login Successful",
            description: "You have been successfully logged in.",
            type: "success",
          });
          await redirectToDashboard();
        },
        onError: (err) => {
          toast.add({
            title: "Google Login Failed",
            description: getApiErrorMessage(err),
            type: "error",
          });
        },
      },
    );
  };

  const handleGoogleLoginError = () => {
    setPromptRequested(false);
    toast.add({
      title: "Google Login Failed",
      description: "Something went wrong. Please try again.",
      type: "error",
    });
  };

  const handlePromptMoment: MomentListener = (notification) => {
    if (notification.isNotDisplayed()) {
      setPromptRequested(false);
      toast.add({
        title: "Google Login Unavailable",
        description: "Google sign-in is unavailable. Please try again later.",
        type: "error",
      });
      return;
    }

    if (notification.isSkippedMoment() || notification.isDismissedMoment()) {
      setPromptRequested(false);
    }
  };

  useGoogleOneTapLogin({
    onSuccess: handleGoogleLoginSuccess,
    onError: handleGoogleLoginError,
    promptMomentNotification: handlePromptMoment,
    disabled: !promptRequested || isBusy,
  });

  return (
    <Button
      type="button"
      variant="outline"
      disabled={promptRequested || isBusy}
      onClick={() => setPromptRequested(true)}
      className="h-10 w-full gap-2 text-sm font-semibold"
    >
      {promptRequested || isBusy ? (
        <Spinner />
      ) : (
        <svg
          aria-hidden="true"
          className="size-4"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.05 5.05 0 0 1-2.2 3.31v2.77h3.57c2.08-1.92 3.27-4.75 3.27-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.85 0-5.27-1.92-6.13-4.51H2.18v2.84A11 11 0 0 0 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.87 14.12a6.6 6.6 0 0 1-.34-2.12c0-.74.13-1.45.34-2.12V7.04H2.18A11 11 0 0 0 1 12c0 1.78.43 3.46 1.18 4.96l3.69-2.84z"
          />
          <path
            fill="#EA4335"
            d="M12 5.25c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.53 10.53 0 0 0 12 1 11 11 0 0 0 2.18 7.04l3.69 2.84C6.73 7.17 9.15 5.25 12 5.25z"
          />
        </svg>
      )}
      Continue with Google
    </Button>
  );
}
