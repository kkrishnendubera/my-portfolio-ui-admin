"use client";
import { EmailIcon } from "@/assets/icons";
import Link from "next/link";
import React, { useState } from "react";
import InputGroup from "../FormElements/InputGroup";
import { Checkbox } from "../FormElements/checkbox";
import { LuLockKeyhole } from "react-icons/lu";
import { LuLockKeyholeOpen } from "react-icons/lu";
import { useAuthSignInHook } from "@/api/hooks/hook";
import { useRouter, useSearchParams } from "next/navigation";
import { ILoginPayload } from "@/types/interface/auth.interface";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { signInSchema } from "@/schema/yup.schema";
import { setCookie } from "nookies";
import { setOAuthAppAccessToken } from "@/api/axiosInstance";
import toast from "react-hot-toast";



export default function SigninWithPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const { mutate, isPending } = useAuthSignInHook();
  const router = useRouter();
  const searchParams = useSearchParams();
  const storageAccessTokenTokenKeyName =
    process.env.NEXT_PUBLIC_ACCESSTOKEN_TOKEN_NAME;
  const storageRefreshTokenTokenKeyName =
    process.env.NEXT_PUBLIC_REFRESH_TOKEN_NAME;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ILoginPayload>({
    resolver: yupResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: ILoginPayload) => {
    console.log("data-------------", data);
    mutate(data, {
      onSuccess: (data) => {
        console.log("data=============", data);
        setCookie(
          null,
          storageAccessTokenTokenKeyName as string,
          data?.data?.accessToken,
          {
            path: "/",
          },
        );
        setCookie(
          null,
          storageRefreshTokenTokenKeyName as string,
          data?.data?.refreshToken,
          {
            path: "/",
          },
        );
          setOAuthAppAccessToken(data?.data?.accessToken);
           toast.success(data?.message);
         const returnUrl = searchParams.get("returnUrl");
          const redirectURL = returnUrl && returnUrl !== '/sign-in' ? returnUrl : '/dashboard';
          router.push(redirectURL as string);
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <div className="mb-4">
            <InputGroup
              type="email"
              label="Email"
              placeholder="Enter your email"
              icon={<EmailIcon />}
              {...field}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>
        )}
      />

      {/* Password */}
      <Controller
        name="password"
        control={control}
        render={({ field }) => (
          <div>
            <InputGroup
              type={showPassword ? "text" : "password"}
              label="Password"
              className="mb-1 [&_input]:py-[15px]"
              placeholder="Enter your password"
              icon={
                showPassword ? (
                  <LuLockKeyholeOpen
                    size={20}
                    className="cursor-pointer"
                    onClick={() => setShowPassword(false)}
                  />
                ) : (
                  <LuLockKeyhole
                    size={20}
                    className="cursor-pointer"
                    onClick={() => setShowPassword(true)}
                  />
                )
              }
              {...field}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>
        )}
      />

      <div className="mb-6 flex items-center justify-between gap-2 py-2 font-medium">
        <Checkbox
          label="Remember me"
          name="remember"
          withIcon="check"
          minimal
          radius="md"
          // onChange={(e) =>
          //   setData({
          //     ...data,
          //     remember: e.target.checked,
          //   })
          // }
        />

        <Link
          href="/auth/forgot-password"
          className="hover:text-primary dark:text-white dark:hover:text-primary"
        >
          Forgot Password?
        </Link>
      </div>

      <div className="mb-4.5">
        <button
          type="submit"
          disabled={isPending}
          className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary p-4 font-medium text-white transition hover:bg-opacity-90 ${
            isPending ? "cursor-not-allowed opacity-70" : ""
          }`}
        >
          {isPending ? "Signing In..." : "Sign In"}
          {isPending && (
            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-white border-t-transparent dark:border-primary dark:border-t-transparent" />
          )}
        </button>
      </div>
    </form>
  );
}
