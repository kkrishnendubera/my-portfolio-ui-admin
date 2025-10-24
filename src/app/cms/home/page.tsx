"use client";

import { useCmsHomeContentUpdate, useCmsHomeDetails } from "@/api/hooks/hook";
import InputGroup from "@/components/FormElements/InputGroup";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import defaulImage from "../../../../public/images/noImage/download.png";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import toast from "react-hot-toast";
import { mediaUrl } from "@/api/endpoints";
import Image from "next/image";

// Dynamic import for CKEditor
const CKEditor = dynamic(
  () => import("@ckeditor/ckeditor5-react").then((mod) => mod.CKEditor),
  { ssr: false },
);

export default function HomePage() {
  const { data, isLoading } = useCmsHomeDetails();
  const { mutate, isPending } = useCmsHomeContentUpdate();

  // state
  const [profileImage, setProfileImage] = useState(defaulImage.src);
  const [backgroundImage, setBackgroundImage] = useState(defaulImage.src);
  const [description, setDescription] = useState("");
  const [title, setTitle] = useState("");
  const [title1, setTitle1] = useState("");
  const [heading, setHeading] = useState("");
  const [profileFile, setProfileFile] = useState<File | null>(null);
  const [backgroundFile, setBackgroundFile] = useState<File | null>(null);

  //  sync form state whenever API data changes
  useEffect(() => {
    if (data?.data) {
      if (data?.data?.profileImage) {
        setProfileImage(`${mediaUrl(`home/${data?.data?.profileImage}`)}`);
      } else {
        setProfileImage(defaulImage.src);
      }

      if (data?.data?.backGroundImage) {
        setBackgroundImage(
          `${mediaUrl(`home/${data?.data?.backGroundImage}`)}`,
        );
      } else {
        setBackgroundImage(defaulImage.src);
      }
      setDescription(data.data.description || "");
      setTitle(data.data.title || "");
      setTitle1(data.data.title1 || "");
      setHeading(data.data.heading || "");
    }
  }, [data]);

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileFile(file);
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const handleProfileReset = () => {
    setProfileFile(null);
    if (data?.data?.profileImage) {
      setProfileImage(`${mediaUrl(`home/${data?.data?.profileImage}`)}`);
    } else {
      setProfileImage(defaulImage.src);
    }
  };

  const handleBackgroundChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBackgroundFile(file);
      setBackgroundImage(URL.createObjectURL(file));
    }
  };

  const handleBackgroundReset = () => {
    setBackgroundFile(null);
    if (data?.data?.backGroundImage) {
      setBackgroundImage(`${mediaUrl(`home/${data?.data?.backGroundImage}`)}`);
    } else {
      setBackgroundImage(defaulImage.src);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    if (profileFile) formData.append("profileImage", profileFile);
    if (backgroundFile) formData.append("backGroundImage", backgroundFile);
    formData.append("title", title);
    formData.append("title1", title1);
    formData.append("heading", heading);
    formData.append("description", description);

    mutate(formData, {
      onSuccess: (res: any) => {
        toast.success(res?.message || "Home content updated");
      },
      onError: (err: any) => {
        toast.error(err?.response?.data?.message || "Update failed");
      },
    });
  };
 console.log(profileImage,'profileImage')
  if (isLoading) return <p className="p-6">Loading...</p>;

  return (
    <div className="mx-auto max-w-4xl p-6">
      <form
        className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        onSubmit={handleSubmit}
      >
        {/* Row 1: Title & Title1 */}
        <InputGroup
          type="text"
          label="Title"
          placeholder="Enter your title"
          value={title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setTitle(e.target.value)
          }
        />
        <InputGroup
          type="text"
          label="Title1"
          placeholder="Enter your title1"
          value={title1}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setTitle1(e.target.value)
          }
        />

        {/* Row 2: Heading */}
        <InputGroup
          type="text"
          label="Heading"
          placeholder="Enter your heading"
          value={heading}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setHeading(e.target.value)
          }
        />

        {/* Profile Image Upload */}
        <div className="flex flex-col gap-2">
          <label className="mb-2 block font-medium text-gray-700">
            Profile Image
          </label>
          <div className="flex items-center gap-4">
            {/* <img
              src={profileImage}
              alt="Profile Preview"
              className="h-20 w-20 rounded-full border object-cover"
            /> */}
            <Image
              src={profileImage}
              alt="Profile Preview"
              width={80} // must provide width
              height={80} // and height
              className="h-20 w-20 rounded-full border object-cover"
            />

            <div className="flex flex-col gap-2">
              <label className="cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow transition hover:bg-blue-700">
                Upload New Photo
                <input
                  type="file"
                  accept="image/png, image/jpeg"
                  className="hidden"
                  onChange={handleProfileChange}
                />
              </label>
              <button
                type="button"
                onClick={handleProfileReset}
                className="rounded-md border border-red-600 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Background Image Upload */}
        <div className="flex flex-col gap-2">
          <label className="mb-2 block font-medium text-gray-700">
            Background Image
          </label>
          <div className="flex items-center gap-4">
            {/* <img
              src={backgroundImage}
              alt="Background Preview"
              className="h-24 w-24 rounded-lg border object-cover"
            /> */}
            <Image
              src={backgroundImage}
               alt="Background Preview"
              width={80} // must provide width
              height={80} // and height
              className="h-24 w-24 rounded-lg border object-cover"
            />
            <div className="flex flex-col gap-2">
              <label className="cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow transition hover:bg-blue-700">
                Upload New Background
                <input
                  type="file"
                  accept="image/png, image/jpeg"
                  className="hidden"
                  onChange={handleBackgroundChange}
                />
              </label>
              <button
                type="button"
                onClick={handleBackgroundReset}
                className="rounded-md border border-red-600 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* CKEditor */}
        <div className="sm:col-span-2">
          <label className="mb-2 block font-medium text-gray-700">
            Description
          </label>
          {typeof window !== "undefined" && (
            <CKEditor
              editor={ClassicEditor as any}
              data={description}
              onChange={(event: any, editor: any) => {
                const data = editor.getData();
                setDescription(data);
              }}
            />
          )}
        </div>

        {/* Buttons */}
        <div className="mt-4 flex gap-4 sm:col-span-2">
          <button
            type="submit"
            disabled={isPending}
            className="flex w-full flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-pink-600 p-4 font-medium text-white transition hover:bg-pink-700"
          >
            {isPending ? "Saving..." : "Save Changes"}
          </button>

          <button
            type="button"
            onClick={() => {
              // reset back to API data
              setTitle(data?.data?.title || "");
              setTitle1(data?.data?.title1 || "");
              setHeading(data?.data?.heading || "");
              setDescription(data?.data?.description || "");
              setProfileImage(
                data?.data?.profileImage
                  ? `${mediaUrl(`home/${data?.data?.profileImage}`)}`
                  : defaulImage.src,
              );
              setBackgroundImage(
                data?.data?.backGroundImage
                  ? `${mediaUrl(`home/${data?.data?.backGroundImage}`)}`
                  : defaulImage.src,
              );
              setProfileFile(null);
              setBackgroundFile(null);
            }}
            className="flex w-full flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-400 bg-white p-4 font-medium text-gray-700"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
