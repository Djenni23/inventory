import { ChevronDown } from "lucide-react";
import React from "react";

export default function UserProfile() {
  return (
    <div className=" flex gap-2 py-1 bg-gray-300 px-2 rounded-full ">
      <div className="font-bold rounded-full bg-gray-200 text-xs p-2">DD</div>
      <div className="text-xs mr-6">
        <h3 className="font-bold text-xs">Djeneba</h3>
        <p className="">@Djenni</p>
      </div>
      <ChevronDown className="w-4 h-4 self-center mr-1" aria-hidden="true" />
    </div>
  );
}
