'use client'

import { BaseDataTable } from "~/components/base-data-table"
import { postColumns, type Post } from "~/components/base-table-columns/post-columns"
import { userColumns, type User } from "~/components/base-table-columns/user-columns"


import { api } from "~/trpc/react"
import { UserProfileCard } from "./user-profile-card"
import { Separator } from "~/components/ui/separator"

export default function DashBoardContent() {

  const postsQuery = api.post.getAll.useQuery();
  const usersQuery = api.user.getAll.useQuery();
  
  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <UserProfileCard />

      <div className="grid grid-cols-1 md:grid-cols-2">
        {postsQuery.data && <BaseDataTable<Post> data={postsQuery.data} columns={postColumns} getRowId={(row) => row.id} title="Tasks"/> }
        {usersQuery.data && <BaseDataTable<User> data={usersQuery.data} columns={userColumns} getRowId={(row) => row.id} title="Usuários"/> }
      </div>
        
      </div>
    </div>
  )
}
