"use client";

import { useState } from "react";
import { api } from "~/trpc/react";
import {
  Field,
  FieldDescription,
  FieldSet,
} from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { ActionDataTable } from "~/components/action-data-table"
import { z } from "zod";

const postSchema = z.object({
  name: z.string().min(1, "O nome da task é obrigatório"),
});

type Post = {
  id: number;
  name: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date | null;
};

export default function PostsPage() {
  const [name, setName] = useState("");
  const [postIdToUpdate, setPostIdToUpdate] = useState<number | null>(null);

  const utils = api.useUtils();

  // Queries
  const postsQuery = api.post.getAll.useQuery();

  // Mutations
  const createPost = api.post.create.useMutation({
    onSuccess: async () => {
      setName("");
      await utils.post.getAll.invalidate();
    },
  });

  const updatePost = api.post.update.useMutation({
    onSuccess: async () => {
      setPostIdToUpdate(null);
      setName("");
      await utils.post.getAll.invalidate();
    },
  });

  const deletePost = api.post.delete.useMutation({
    onSuccess: async () => {
      await utils.post.getAll.invalidate();
    },
  });

  function handleEdit(post: Post) {
    setPostIdToUpdate(post.id);
    setName(post.name);
  }

  function handleDelete(post: Post) {
    deletePost.mutate({ id: post.id });
  }

  function handleSubmit() {
    const parsed = postSchema.safeParse({ name });

    if (!parsed.success) {
      console.log(parsed.error.flatten().fieldErrors);
      return;
    }

    if (postIdToUpdate) {
      updatePost.mutate({
        id: postIdToUpdate,
        name: parsed.data.name,
      });
    } else {
      createPost.mutate({
        name: parsed.data.name,
      });
    }
  }


  function handleCancelEdit() {
    setPostIdToUpdate(null);
    setName("");
  }

  return (
    <div className="p-8">
      <section className="p-6">
        <h1 className="mb-6 text-3xl font-bold">
          {postIdToUpdate ? "Editar Task" : "Criar Task"}
        </h1>

        <div className="mb-8 flex gap-2">
          <FieldSet className="w-full max-w-xs">
            <Field>
              <Input
                id="task"
                type="text"
                placeholder="Digite o nome da task"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <FieldDescription>
                {postIdToUpdate
                  ? "Edite o título da task."
                  : "Escreva o título da sua nova task."}
              </FieldDescription>
            </Field>
          </FieldSet>

          <Button
            onClick={handleSubmit}
            className={
              postIdToUpdate
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-green-600 hover:bg-green-700"
            }
          >
            {postIdToUpdate ? "Editar" : "Criar"}
          </Button>

          {postIdToUpdate && (
            <Button
              variant="ghost"
              onClick={handleCancelEdit}
            >
              Cancelar
            </Button>
          )}
        </div>
      </section>

      {postsQuery.data && (
        <ActionDataTable
          data={postsQuery.data}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
