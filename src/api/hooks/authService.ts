// api/authService.ts
import axios from "axios";
import { setCookie, destroyCookie, parseCookies } from "nookies";
import { endpoints,baseUrlApi } from "../endpoints";
import { setOAuthAppAccessToken } from "../axiosInstance";
import {redirect} from "next/navigation";


export const generateToken = async () => {
  try {
    const cookies = parseCookies();
    const accessToken =
      cookies[process.env.NEXT_PUBLIC_ACCESSTOKEN_TOKEN_NAME!];
    const refreshToken =
      cookies[process.env.NEXT_PUBLIC_REFRESH_TOKEN_NAME!];

    const storageAccessTokenTokenKeyName =
      process.env.NEXT_PUBLIC_ACCESSTOKEN_TOKEN_NAME!;
    const storageRefreshTokenTokenKeyName =
      process.env.NEXT_PUBLIC_REFRESH_TOKEN_NAME!;

  if (!refreshToken) {
      if (typeof window !== "undefined") {
        window.location.href = "/sign-in";
      }
      return null;
    }

    const { data } = await axios.post(
      `${baseUrlApi}${endpoints.auth.genareteToken}`,
      { accessToken, refreshToken }
    );

    if (data?.statusCode === 200) {
      // Clear old cookies
      destroyCookie(null, storageAccessTokenTokenKeyName);
      destroyCookie(null, storageRefreshTokenTokenKeyName);

      // Save new cookies
      setCookie(null, storageAccessTokenTokenKeyName, data.data.accessToken, { path: "/" });
      setCookie(null, storageRefreshTokenTokenKeyName, data.data.refreshToken, { path: "/" });

      // Update in-memory token for axios
      setOAuthAppAccessToken(data.data.accessToken);

      return data.data.accessToken;
    } else {
      if (typeof window !== "undefined") {
        window.location.href = "/sign-in";
      }
    }
  } catch (error) {
    console.error("generateToken error:", error);
    redirect("/sign-in");
  }
};