import { TCommonSchema } from "@/types/common/common.schema";
import { ICmsHomeData, IGalleryContenData, ISettingData } from "@/types/interface/cms.interface";

export type TAuthModel = {
  ISignInReq: { email: string; password: string };
  IGenaretTokenReq: { accessToken: string; refreshToken: string };
  ILoginResData: {
    _id: string;
    fullName: string;
    email: string;
    role: TAuthModel["IRole"];
    profileImage: string;
    status: string;
    createdAt: string;
  };
  IData: {
    user: TAuthModel["IUserData"];
    accessToken: string;
    refreshToken: string;
  };
  IForgotPassReq: {
    email: string;
  };
  IResetPassReq: {
    newPassword: string;
    authToken: string;
  };
  IRole: {
    _id: string;
    role: string;
    roleDisplayName: string;
  };
  IUserData: {
    _id: string;
    role: TAuthModel["IRole"];
    fullName: string;
    email: string;
    userName: string;
    profileImage: string;
    status: string;
    createdAt: string;
  };
  IAuthResponseBody: {
    _id: string;
    role: string;
    fullName: string;
    countryCode: string;
    phone: string;
    email: string;
    userName: string;
    password: string;
    profileImage: string;
    emailOtp: string;
    otpExpireTime: string;
    status: string;
    isDeleted: boolean;
    createdAt: string;
    updatedAt: string;
  };
  ILoginResponse: TCommonSchema["BaseApiResponse"] & {
    data: TAuthModel["IData"];
  };
    IGenerateTokenResponse: TCommonSchema["BaseApiResponse"] & {
    data: TAuthModel["IGenaretTokenReq"];
  };
  IResetPassResponse: TCommonSchema["BaseApiResponse"] & {
    data: TAuthModel["IAuthResponseBody"];
  };



  ICmsHomeResponse: TCommonSchema["BaseApiResponse"] & {
    data: ICmsHomeData;
  };

  IGalleryContenResponse: TCommonSchema["BaseApiResponse"] & {
    data: IGalleryContenData;
  };

  ISettingResponse: TCommonSchema["BaseApiResponse"] & {
    data: ISettingData;
  };
  
};
