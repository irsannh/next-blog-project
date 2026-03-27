"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { Textarea } from "../ui/textarea";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AddBlog({
  title,
  description,
  blog,
  children,
}: {
  title: string;
  description: string;
  blog?: any;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const initialState = {
    title: "",
    description: "",
    imageUrl: "",
  };
  const [openBlogDialog, setOpenBlogDialog] = useState<boolean>(false);
  const [blogFormData, setBlogFormData] = useState(initialState);

  useEffect(() => {
    if (blog) {
      setBlogFormData({
        title: blog.title,
        description: blog.description,
        imageUrl: blog.imageUrl,
      });
    }
  }, [blog]);

  async function handleSubmit() {
    try {
      const response =
        blog !== null && blog !== undefined
          ? await fetch(`http://localhost:3000/api/blogs/${blog._id}`, {
              method: "PUT",
              body: JSON.stringify(blogFormData),
            })
          : await fetch("http://localhost:3000/api/blogs", {
              method: "POST",
              body: JSON.stringify(blogFormData),
            });

      const result = await response.json();

      if (result?.success) {
        setBlogFormData(initialState);
        setOpenBlogDialog(false);
        toast("Succeed Save Blog Data", {
          description: "Page Updated!",
        });
        router.refresh();
      }
    } catch (error: any) {
      console.error(error);
      toast("Failed Save Blog Data", {
        description: "There was a problem with your request.",
      });
      setBlogFormData(initialState);
    }
  }

  return (
    <Dialog open={openBlogDialog} onOpenChange={setOpenBlogDialog}>
      {/* Trigger */}
      <DialogTrigger asChild>{children}</DialogTrigger>

      {/* Content */}
      <DialogContent className="sm:max-w-sm">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Field>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                value={blogFormData.title}
                onChange={(e) =>
                  setBlogFormData({
                    ...blogFormData,
                    [e.target.name]: e.target.value,
                  })
                }
              />
            </Field>

            <Field>
              <Label htmlFor="description">Description</Label>
              <Textarea
                className="max-h-30 overflow-y-auto resize-none"
                id="description"
                name="description"
                value={blogFormData.description}
                onChange={(e) =>
                  setBlogFormData({
                    ...blogFormData,
                    [e.target.name]: e.target.value,
                  })
                }
              />
            </Field>

            <Field>
              <Label htmlFor="imageUrl">Image URL</Label>
              <Input
                id="imageUrl"
                name="imageUrl"
                value={blogFormData.imageUrl}
                onChange={(e) =>
                  setBlogFormData({
                    ...blogFormData,
                    [e.target.name]: e.target.value,
                  })
                }
              />
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>

            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
