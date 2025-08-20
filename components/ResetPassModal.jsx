"use client";

import resetPassword from "@/app/(app)/profile/actions";
import React, { useActionState } from "react";

export default function ResetPassModal() {
  const [state, action, pending] = useActionState(resetPassword, {
    error: "",
    message: "",
  });

  return (
    <>
      <label htmlFor="my_modal_1" className="btn rounded-lg">
        reset password
      </label>
      <input type="checkbox" id="my_modal_1" className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box bg-white flex flex-col gap-10">
          <h3 className="font-bold text-lg">Reset Password</h3>
          {state.message ? (
            <>
              <span>{state.message}</span>
              <label htmlFor="my_modal_1" className="btn rounded-lg w-fit">
                Close
              </label>
            </>
          ) : (
            <form action={action} className="flex flex-col gap-10">
              <div className="container">
                <label htmlFor="password">password</label>
                <input
                  autoComplete="true"
                  type="password"
                  id="password"
                  name="password"
                  className="input input_cont "
                />
              </div>
              <div className="modal-action flex gap-3 items-center">
                <button type="submit">Reset</button>
                <label htmlFor="my_modal_1" className="btn rounded-lg">
                  Cancel
                </label>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
