import { useMutation, useQuery } from '@tanstack/react-query';
import axiosInstance from '@/api/axiosInstance'; 
import { endpoints } from '@/api/endpoints'; 
import { TAuthModel } from './schema';
import { AdminCmsEnum, AuthQueryEnum } from './key';


export const useAuthSignInHook = () => {
  return useMutation({
    mutationKey: [AuthQueryEnum.SignIn],
    mutationFn: async (payload: TAuthModel['ISignInReq']) => {
      const res = await axiosInstance.post<TAuthModel['ILoginResponse']>(
        endpoints.auth.signIn,
        payload
      );
      return res?.data;
    },
  });
};

export const useAuthProfile = () => {
  return useQuery({
    queryKey: [AuthQueryEnum.Profile],
    queryFn: async () => {
      const res = await axiosInstance.get(endpoints.auth.getProfile);
      return res?.data;
    },
    refetchOnMount: "always",
     refetchOnWindowFocus: true, 
     staleTime: 0,  
  });
};

// for cms home 

export const useCmsHomeContentUpdate = () => {
  return useMutation({
    mutationKey: [AdminCmsEnum.homecontentupdate],
    mutationFn: async (payload: FormData) => {
      const res = await axiosInstance.post<TAuthModel['ICmsHomeResponse']>(
        endpoints.cms.home.update,
        payload
      );
      return res?.data;
    },
  });
};
export const useCmsHomeDetails = () => {
  return useQuery({
    queryKey: [AdminCmsEnum.homedetails],
    queryFn: async () => {
      const res = await axiosInstance.get<TAuthModel['ICmsHomeResponse']>(endpoints.cms.home.details);
      return res?.data;
    }, 
  });
};



//gallary content

export const useCmsgalleryContentUpdate = () => {
  return useMutation({
    mutationKey: [AdminCmsEnum.galleryContentUpdate],
    mutationFn: async (payload: any) => {
      const res = await axiosInstance.post<TAuthModel['IGalleryContenResponse']>(
        endpoints.cms.galleryContent.update,
        payload
      );
      return res?.data;
    },
  });
};
export const useCmsgalleryContentDetails = () => {
  return useQuery({
    queryKey: [AdminCmsEnum.galleryContentDetails],
    queryFn: async () => {
      const res = await axiosInstance.get<TAuthModel['IGalleryContenResponse']>(endpoints.cms.galleryContent.details);
      return res?.data;
    }, 
  });
};

// setting 

export const useSettingUpdate = () => {
  return useMutation({
    mutationKey: [AdminCmsEnum.settingUpdate],
    mutationFn: async (payload: any) => {
      const res = await axiosInstance.post<TAuthModel['ISettingResponse']>(
        endpoints.setting.update,
        payload
      );
      return res?.data;
    },
  });
};
export const useSettingDetails = () => {
  return useQuery({
    queryKey: [AdminCmsEnum.settingDetails],
    queryFn: async () => {
      const res = await axiosInstance.get<TAuthModel['ISettingResponse']>(endpoints.setting.details);
      return res?.data;
    }, 
  });
};

