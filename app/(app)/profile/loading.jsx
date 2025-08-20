import React from "react";

export default function loading() {
  return (
    <section className="w-full h-full flex justify-center items-center gap-4">
      <h2 className="text-xl capitalize ">loading Page</h2>
      <span className="loading text-blue-500 w-10" />
    </section>
  );
}
