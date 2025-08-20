import Link from "next/link";
import React from "react";

export default function PostsSkeleton({ count }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="flex w-full flex-col gap-4 p-4 border rounded shadow animate-pulse"
        >
          <div className="h-4 w-28 bg-gray-400 rounded"></div>
          <div className="h-4 w-full bg-gray-400 rounded"></div>
          <div className="h-4 w-full bg-gray-400 rounded"></div>
          <div className="flex justify-end">
            <div className="h-8 w-20 bg-gray-400 rounded"></div>
          </div>
        </div>
      ))}
    </section>
  );
}
