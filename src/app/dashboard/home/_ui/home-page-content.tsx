'use client'

import { BaseDataTable } from "~/components/base-data-table"
import { SectionCards } from "~/components/section-cards"

import { api } from "~/trpc/react"

export default function DashBoardContent() {

  const postsQuery = api.post.getAll.useQuery();
  
  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <SectionCards />

        {postsQuery.data && <BaseDataTable data={postsQuery.data} /> }
      </div>
    </div>
  )
}
