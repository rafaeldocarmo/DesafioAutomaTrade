"use client"

import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card"
import { Badge } from "~/components/ui/badge"
import {
  IconUser,
  IconMail,
  IconCalendar,
  IconNotes,
} from "@tabler/icons-react"
import { api } from "~/trpc/react"

export function UserProfileCard() {
  const { data, isLoading } = api.user.me.useQuery()

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 px-4 lg:px-6">
        <Card>
          <CardHeader>
            <CardDescription>Conta</CardDescription>
            <CardTitle className="text-2xl">
              Carregando...
            </CardTitle>
          </CardHeader>
        </Card>
      </div>
    )
  }

  if (!data) return null

  return (

    <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 xl:grid-cols-2 2xl:grid-cols-3">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Conta</CardDescription>

          <CardTitle className="flex items-center gap-2 text-2xl font-semibold">
            <IconUser className="size-5 text-muted-foreground" />
            {data.name ?? "Usuário"}
          </CardTitle>

          <CardAction>
            <Badge variant="outline" className="flex items-center gap-1">
              <IconNotes className="size-4" />
              {data.postCount} posts
            </Badge>
          </CardAction>
        </CardHeader>

        <CardFooter className="flex flex-col items-start gap-2 text-sm">
          <div className="flex items-center gap-2">
            <IconMail className="size-4 text-muted-foreground" />
            <span>{data.email}</span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <IconCalendar className="size-4" />
            Criado em{" "}
            {data.createdAt.toLocaleDateString("pt-BR")}
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
