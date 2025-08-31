"use client";

import { useCmsgalleryContentDetails, useCmsgalleryContentUpdate } from "@/api/hooks/hook";
import InputGroup from "@/components/FormElements/InputGroup";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Dynamic import for CKEditor to avoid SSR issues
const CKEditor = dynamic(
  () => import("@ckeditor/ckeditor5-react").then((mod) => mod.CKEditor),
  { ssr: false },
);

import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import toast from "react-hot-toast";

export default function GalleryContentPage() {
  const { data, isLoading } = useCmsgalleryContentDetails();
  const { mutate, isPending } = useCmsgalleryContentUpdate();

  const [title, setTitle] = useState<string>("");
  const [heading, setHeading] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  useEffect(()=>{
     if (data?.data) {
          setDescription(data.data.description || "");
          setTitle(data.data.title || "");
          setHeading(data.data.heading || "");
        }

  },[data])

    const handleSubmit=(e:React.FormEvent)=>{
      e.preventDefault()
      const payload={
        title,
        heading,
        description
      }
      mutate(payload,{
        onSuccess:(res)=>{
        toast.success(res?.message || "Gallery content content updated");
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
        {/* Row 1: Title & Title1 */}
        <InputGroup
          type="text"
          label="Title"
          placeholder="Enter your title"
          value={title}
          onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setTitle(e.target.value)}
        />

        {/* Row 2: Heading & Background Image URL */}
        <InputGroup
          type="text"
          label="Heading"
          placeholder="Enter your heading"
          defaultValue={heading}
          onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setHeading(e.target.value)}
        />

        {/* CKEditor */}
        <div className="sm:col-span-2">
          <label className="mb-2 block font-medium text-gray-700">
            Description
          </label>
          {typeof window !== "undefined" && (
            <CKEditor
              editor={ClassicEditor as any}
              data={description}
              onChange={(event:any,editor:any)=>{
                const data=editor.getData()
                setDescription(data);
              }}
              config={{
                toolbar: [
                  "heading",
                  "|",
                  "bold",
                  "italic",
                  "link",
                  "bulletedList",
                  "numberedList",
                  "blockQuote",
                  "|",
                  "undo",
                  "redo",
                  "|",
                  "fontColor",
                  "fontBackgroundColor",
                  "fontSize",
                  "alignment",
                ],
                fontColor: {
                  colors: [
                    { color: "hsl(0, 0%, 0%)", label: "Black" },
                    { color: "hsl(0, 75%, 60%)", label: "Red" },
                    { color: "hsl(30, 75%, 60%)", label: "Orange" },
                    { color: "hsl(60, 75%, 60%)", label: "Yellow" },
                    { color: "hsl(90, 75%, 60%)", label: "Light Green" },
                    { color: "hsl(120, 75%, 60%)", label: "Green" },
                    { color: "hsl(180, 75%, 60%)", label: "Cyan" },
                    { color: "hsl(240, 75%, 60%)", label: "Blue" },
                    { color: "hsl(300, 75%, 60%)", label: "Purple" },
                  ],
                },
              }}
            />
          )}
        </div>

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
              setTitle(data?.data?.title || "");
              setHeading(data?.data?.heading || "");
              setDescription(data?.data?.description || "");
            }}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
