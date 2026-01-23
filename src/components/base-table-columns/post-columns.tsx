import { type ColumnDef } from "@tanstack/react-table"
import { DragHandle } from "~/components/base-table-columns/drag-handle"
import z from "zod"

export const schema = z.object({
  id: z.number(),
  name: z.string(),
  userId: z.string(),
  createdAt: z.date(),
  updatedAt: z.date().nullable(),
});

export type Post = z.infer<typeof schema>

export const postColumns: ColumnDef<Post>[] = [
  {
    id: "drag",
    header: () => null,
    cell: ({ row }) => <DragHandle id={row.original.id} />,
  },
  {
    accessorKey: "task",
    header: "Task",
    cell: ({ row }) => {
      return <h2>{row.original.name}</h2>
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
  {
    accessorKey: "updatedAt",
    header: "Atualizado",
    cell: ({ row }) => {
      return <h2>{row.original.updatedAt?.toDateString()}</h2>
    },
    enableHiding: false,
  },
]
