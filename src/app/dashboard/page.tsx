// Home.tsx (Server Component, async allowed)
import { Suspense, useEffect } from "react";
import { OverviewCardsGroup } from "./_components/overview-cards";
import { OverviewCardsSkeleton } from "./_components/overview-cards/skeleton";
import { RegionLabels } from "./_components/region-labels";
import { ChatsCard } from "./_components/chats-card";
import ClientWrapper from "@/wrapper/user.wrapper";

type PropsType = {
  searchParams?: { selected_time_frame?: string | string[] };
};


// { searchParams }: PropsType

export default async function Home() {
// const param = searchParams?.selected_time_frame;
  // const selected_time_frame = Array.isArray(param) ? param[0] : param ?? "";


  return (
    <>
      <Suspense fallback={<OverviewCardsSkeleton />}>
        <OverviewCardsGroup />
      </Suspense>

      <div className="mt-4 grid grid-cols-12 gap-4 md:mt-6 md:gap-6 2xl:mt-9 2xl:gap-7.5">
        <RegionLabels />
        <Suspense fallback={null}>
          <ChatsCard />
        </Suspense>
        <ClientWrapper  />
      </div>
    </>
  );
}
