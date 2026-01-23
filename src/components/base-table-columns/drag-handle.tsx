// src/components/data-table/drag-handle.tsx
"use client"

import { useSortable } from "@dnd-kit/sortable"
import { type UniqueIdentifier } from "@dnd-kit/core"
import { Button } from "~/components/ui/button"
import { IconGripVertical } from "@tabler/icons-react"

export function DragHandle({ id }: { id: UniqueIdentifier }) {
  const { attributes, listeners } = useSortable({ id })

  return (
    <Button
      {...attributes}
      {...listeners}
      variant="ghost"
      size="icon"
      className="size-7"
    >
      <IconGripVertical className="size-3" />
    </Button>
  )
}
