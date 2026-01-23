'use client'

import { BaseDataTable } from "~/components/base-data-table"
import { userColumns, type User } from "~/components/base-table-columns/user-columns"


import { api } from "~/trpc/react"

export default function UsersPageContent() {

  const usersQuery = api.user.getAll.useQuery();
  
  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        {usersQuery.data && <BaseDataTable<User> data={usersQuery.data} columns={userColumns} getRowId={(row) => row.id} title="Usuários"/> }
      </div>
    </div>
  )
}
