/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Delete, Edit } from "lucide-react";
import AddBlog from "./add-blog";
import { DTOBlogs } from "@/types";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function EditDelete({ blog }: { blog: DTOBlogs }) {
  const router = useRouter();

  async function handleDeleteById() {
    try {
      const response = await fetch(
        `http://localhost:3000/api/blogs/${blog._id}`,
        {
          method: "DELETE",
        },
      );

      const result = await response.json();

      if (result.success) {
        toast("Succeed Deleted Blog Data", {
          description: "Page Updated!",
        });

        router.push("/blogs");
      }
    } catch (error: any) {
      console.error(error);
      toast("Failed to Delete Blog Data", {
        description: "Failed",
      });
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost">. . .</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <AddBlog
              blog={blog}
              title="Update Blog"
              description="Edit your Blog here. Click save when you're done."
            >
              <div className="flex flex-row items-center gap-x-1">
                <Edit />
                <span>Edit</span>
              </div>
            </AddBlog>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleDeleteById}>
            <Delete />
            <span>Delete</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
