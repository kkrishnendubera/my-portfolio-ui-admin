export const baseUrlApi = `${process.env.NEXT_PUBLIC_BASE_URL}/api`;
export const baseUrlMedia = process.env.NEXT_PUBLIC_BASE_URL;

export const mediaUrl = (url: string) => {
  return `${baseUrlMedia}/uploads/${url}`;
};

export const endpoints = {
  auth: {
    signIn:'/auth/login',
    genareteToken:'/auth/refresh-token',
    getProfile:'/auth/profile-details'
  },
  cms:{
    home:{
      details:'/v1/admin/home-content/details',
      update:'/v1/admin/home-content/create'
    },
    galleryContent:{
      update:'/v1/admin/gallery-content/create',
      details:'/v1/admin/gallery-content/details'
    },
  },
    setting:{
      update:'/v1/admin/setting/create',
      details:'/v1/admin/setting/details'
    }
};
