import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { destroyCookie, parseCookies, setCookie } from "nookies";
import toast from "react-hot-toast";
import { baseUrlApi, endpoints } from "../endpoints";
import { TCommonSchema } from "@/types/common/common.schema";
// import { useAuthGenareteTokenHook } from "../hooks/auth/hook";
import { generateToken } from "../hooks/authService";


const axiosInstance = axios.create({
  baseURL: baseUrlApi,
});

//oauth app access token
let oauthAppAccessToken: string | null = null;
export const setOAuthAppAccessToken = (
  _accessToken: typeof oauthAppAccessToken,
) => {
  oauthAppAccessToken = _accessToken;
};
export const getOAuthAppAccessToken = () => {
  return oauthAppAccessToken;
};

// Authentication and Authorization
axiosInstance.interceptors.request.use((config) => {
  const cookies = parseCookies();
  let _token = cookies[process.env.NEXT_PUBLIC_ACCESSTOKEN_TOKEN_NAME!];
  const AuthToken = getOAuthAppAccessToken();

  if (AuthToken) {
    _token = AuthToken;
  }

  if (_token && !!config.headers) {
    config.headers["Authorization"] = `Bearer ${_token}`;
  }

  return config;
});

axiosInstance.interceptors.response.use(
  (res) => {
    return res;
  },
  async (error: AxiosError<TCommonSchema["BaseApiErrorResponse"]>) => {
    //refresh token
       const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
  // const originalRequest = error.config;
  // console.log('error.response?.status===========',error.response?.status)
  // console.log('originalRequest._retry===========',originalRequest._retry)

    if (error.response?.status === 401&& !originalRequest._retry ) {
  //     console.log('fffffffffffffffffffffff==================')
  //  const cookies = parseCookies();
  //   const accessToken = cookies[process.env.NEXT_PUBLIC_ACCESSTOKEN_TOKEN_NAME!];
  //   const refreshToken =cookies[process.env.NEXT_PUBLIC_REFRESH_TOKEN_NAME!];
  //   console.log('accessToken',accessToken)
  //   console.log('refreshToken',refreshToken)

  //   const storageAccessTokenTokenKeyName =process.env.NEXT_PUBLIC_ACCESSTOKEN_TOKEN_NAME!;
  //   const storageRefreshTokenTokenKeyName =process.env.NEXT_PUBLIC_REFRESH_TOKEN_NAME!;

  // if (!refreshToken) {
  //     if (typeof window !== "undefined") {
  //       window.location.href = "/sign-in";
  //     }
  //     return null;
  //   }
  //    const { data } = await axios.post(
  //     `${baseUrlApi}${endpoints.auth.genareteToken}`,
  //     { accessToken, refreshToken }
  //   );
  // console.log('data',data)

//  if (!refreshToken) {
//       if (typeof window !== "undefined") {
//         window.location.href = "/sign-in";
//       }
//       return null;
//     }
//     console.log('hello',refreshToken)

      const newAccessToken = await generateToken();

       console.log('newAccessToken==========',newAccessToken )
      if (newAccessToken) {
        if (originalRequest.headers) {
          originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
        }
        return axiosInstance(originalRequest); // retry failed request with new token
      } else {
        if (typeof window !== "undefined") {
          window.location.href = "/sign-in";
        }
      }
    }

    // If not refresh case, show toast
    const apiError = error.response?.data;
    const message =
      (typeof apiError?.message === "string"
        ? apiError?.message
        : (apiError?.message as any)?.message) || "Something went wrong";

    if (message) toast.error(message);

    return Promise.reject(error);
  },
);

export default axiosInstance;
