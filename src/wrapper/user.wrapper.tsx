// client-wrapper.tsx (Client Component)
"use client";

import { useEffect } from "react";
import { useAuthProfile } from "@/api/hooks/hook";
import { createTimeFrameExtractor } from "@/utils/timeframe-extractor";
import { useDispatch } from "react-redux";
import { setProfile } from "@/store/slice/user.slice";
import { usePathname } from "next/navigation";
import { generateToken } from "@/api/hooks/authService";

export default function ClientWrapper() {
  const dispatch = useDispatch();
  const pathname = usePathname();

  const { data, isLoading, refetch } = useAuthProfile();

  useEffect(() => {
    if (data?.statusCode === 200 && data.data) {
      dispatch(setProfile(data.data));
    }
  }, [data, dispatch]);

  useEffect(() => {
    if (pathname === "/dashboard") {
      refetch();
    }
  }, [pathname, refetch]);

  // const extractTimeFrame = createTimeFrameExtractor(selected_time_frame);

  return null;
}