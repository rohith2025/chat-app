import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div className="flex h-screen w-full">
      <div className="flex-1 flex overflow-hidden dark:bg-[#dedede55] bg-[#22185a] relative justify-center items-center">
        {/* <img
          src="/redis-logo.svg"
          alt="Redis Logo"
          className="absolute -left-1/4 opacity-25 -bottom-52 lg:scale-125 xl:scale-100 scale-[2] pointer-events-none select-none -z-1"
        ></img> */}
        <div className="flex flex-col gap-2 px-4 xl:ml-40 text-center md:text-start font-semibold">
          <Image
            src={"/logo.png"}
            alt="Redis Logo"
            width={769} 
            height={173}
            className="mt-20 w-[420px] z-0 pointer-events-none select-none"
          ></Image>

          <p className="text-base md:text-2xl text-balance z-10 text-white font-mono">
            Talk Without Any Limits.
          </p>
          <p className="text-base md:text-2xl text-balance z-10 text-white font-mono">
            Fast, Reliable, Secure Chat.
          </p>
        </div>
      </div>
      <div className="flex-1 relative overflow-hidden justify-center items-center hidden md:flex ">
        <Image
            src={"/hero-right.png"}
            alt="Hero Img"
            fill
            className="object-cover dark:opacity-60 opacity-90 pointer-events-none select-none h-full"
          ></Image>
      </div>
    </div>
  );
};

export default page;