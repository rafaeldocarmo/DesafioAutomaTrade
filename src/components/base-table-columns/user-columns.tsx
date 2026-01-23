import { type ColumnDef } from "@tanstack/react-table"
import { DragHandle } from "~/components/base-table-columns/drag-handle"
import z from "zod"

export const schema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  emailVerified: z.boolean(),
  image: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type User = z.infer<typeof schema>

export const userColumns: ColumnDef<User>[] = [
  {
    id: "drag",
    header: () => null,
    cell: ({ row }) => <DragHandle id={row.original.id} />,
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      return <h2>{row.original.name}</h2>
    },
    enableHiding: false,
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => {
      return <h2>{row.original.email}</h2>
    },
    enableHiding: false,
  },
  {
    accessorKey: "createdAt",
    header: "Criado",
    cell: ({ row }) => {
      return <h2>{row.original.createdAt.toDateString()}</h2>
    },
    enableHiding: false,
  },
  
]
