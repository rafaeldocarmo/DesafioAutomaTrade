'use client'

import { Spinner } from "./ui/spinner"

export const Loading = () => {
  return (
    <div className="
      fixed inset-0 z-[9999]
      flex items-center justify-center
      bg-black/30 backdrop-blur-sm
    ">
      <Spinner />
    </div>
  )
}
