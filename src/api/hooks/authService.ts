// api/authService.ts
import axios from "axios";
import { setCookie, destroyCookie, parseCookies } from "nookies";
import { endpoints,baseUrlApi } from "../endpoints";
import { setOAuthAppAccessToken } from "../axiosInstance";
import {redirect} from "next/navigation";


export const generateToken = async () => {
  try {
    const cookies = parseCookies();
    const accessToken = cookies[process.env.NEXT_PUBLIC_ACCESSTOKEN_TOKEN_NAME!];
    const refreshToken = cookies[process.env.NEXT_PUBLIC_REFRESH_TOKEN_NAME!];

    const storageAccessTokenTokenKeyName = process.env.NEXT_PUBLIC_ACCESSTOKEN_TOKEN_NAME!;
    const storageRefreshTokenTokenKeyName = process.env.NEXT_PUBLIC_REFRESH_TOKEN_NAME!;

    if (!refreshToken) {
      if (typeof window !== "undefined") window.location.href = "/sign-in";
      return null;
    }

    console.log("🔍 Token refresh URL:", `${baseUrlApi}${endpoints.auth.genareteToken}`);
    console.log("🔍 Sending tokens:", { accessToken, refreshToken });

    const { data } = await axios.post(
      `${baseUrlApi}${endpoints.auth.genareteToken}`,
      { refreshToken } // ✅ Send only what backend expects
    );

    if (data?.statusCode === 200) {
      destroyCookie(null, storageAccessTokenTokenKeyName);
      destroyCookie(null, storageRefreshTokenTokenKeyName);

      setCookie(null, storageAccessTokenTokenKeyName, data.data.accessToken, { path: "/" });
      setCookie(null, storageRefreshTokenTokenKeyName, data.data.refreshToken, { path: "/" });

      setOAuthAppAccessToken(data.data.accessToken);
      return data.data.accessToken;
    } else {
      if (typeof window !== "undefined") window.location.href = "/sign-in";
    }
  } catch (error: any) {
    console.error("generateToken error:", error?.response?.data || error);
    if (typeof window !== "undefined") window.location.href = "/sign-in";
    return null;
  }
};