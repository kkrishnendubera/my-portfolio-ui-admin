"use client";

import {  useSettingDetails, useSettingUpdate } from "@/api/hooks/hook";
import InputGroup from "@/components/FormElements/InputGroup";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function GalleryContentPage() {
  const { data, isLoading } = useSettingDetails();
  const { mutate, isPending } = useSettingUpdate();

  const [email, setEmail] = useState<string>("");
  const [linkdinLink, setlinkdinLink] = useState<string>("");
  const [gihubLink, setGihubLink] = useState<string>("");
  const [upworkLink, setUpworkLink] = useState<string>("");
  const [youtubeLink, setYoutubeLink] = useState<string>("");
  const [facebookLink, setFacebookLink] = useState<string>("");
  const [instgarmLink, setInstgarmLink] = useState<string>("");

  useEffect(()=>{
     if (data?.data) {
          setEmail(data.data.email || "");
          setlinkdinLink(data.data.linkdin_link || "");
          setGihubLink(data.data.github_link || "");
          setUpworkLink(data.data.upwork_link || "");
          setYoutubeLink(data.data.youtube_link || "");
          setFacebookLink(data.data.facebook_link || "");
          setInstgarmLink(data.data.instgam_link || "");

        }

  },[data])

    const handleSubmit=(e:React.FormEvent)=>{
      e.preventDefault()
      const payload={
        email,
        linkdin_link:linkdinLink,
        upwork_link:upworkLink,
        github_link:gihubLink,
        youtube_link:youtubeLink,
        facebook_link:facebookLink,
        instgam_link:instgarmLink
      }
      mutate(payload,{
        onSuccess:(res)=>{
        toast.success(res?.message || "updated successfully");
        },
        onError:(err:any)=>{
        toast.error(err?.response?.data?.message || "Update failed");
        }

      })

    }


  if (isLoading) return <p className="p-6">Loading...</p>;


  return (
    <div className="mx-auto max-w-4xl p-6">
      <form className="grid grid-cols-1 gap-6 sm:grid-cols-2" onSubmit={handleSubmit}>
        <InputGroup
          type="text"
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setEmail(e.target.value)}
        />

        <InputGroup
          type="text"
           label="Linkdin Link"
          placeholder="Enter your linkdin link"
          defaultValue={linkdinLink}
          onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setlinkdinLink(e.target.value)}
        />

        <InputGroup
          type="text"
           label="Upwork Link"
          placeholder="Enter your upwok link"
          defaultValue={upworkLink}
          onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setUpworkLink(e.target.value)}
        />


        <InputGroup
          type="text"
         label="Github Link"
          placeholder="Enter your github link"
          defaultValue={gihubLink}
          onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setGihubLink(e.target.value)}
        />


        <InputGroup
          type="text"
          label="Youtub Link"
          placeholder="Enter your youtube link"
          defaultValue={youtubeLink}
          onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setYoutubeLink(e.target.value)}
        />


        <InputGroup
          type="text"
          label="Facebook Link"
          placeholder="Enter your facebook link"
          defaultValue={facebookLink}
          onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setFacebookLink(e.target.value)}
        />

        <InputGroup
          type="text"
          label="Instagram Link"
          placeholder="Enter your instagram link"
          defaultValue={instgarmLink}
          onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setInstgarmLink(e.target.value)}
        />

        {/* Buttons: Save & Reset */}
        <div className="mt-4 flex gap-4 sm:col-span-2">
          {/* Save Button */}
          <button
            type="submit"
            disabled={isPending}
            className="flex w-full flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-pink-600 p-4 font-medium text-white transition hover:bg-pink-700"
          >
           {isPending ? "Saving..." : "Save Changes"}
          </button>

          {/* Reset Button */}
          <button
            type="button"
            className="flex w-full flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-400 bg-white p-4 font-medium text-gray-700"
            onClick={()=>{
               setEmail(data?.data.email || "");
          setlinkdinLink(data?.data.linkdin_link || "");
          setGihubLink(data?.data.github_link || "");
          setUpworkLink(data?.data.upwork_link || "");
          setYoutubeLink(data?.data.youtube_link || "");
          setFacebookLink(data?.data.facebook_link || "");
          setInstgarmLink(data?.data.instgam_link || "");

            }}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
