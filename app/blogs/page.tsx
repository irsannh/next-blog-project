import BlogList from "@/components/blogs/blog-list";

async function fetchBlogs() {
  try {
    const data = await fetch("http://localhost:3000/api/blogs", {
      cache: "no-store",
    });
    return data.json();
  } catch (error) {
    throw new Error("Failed fetch resources");
  }
}

export default async function Page() {
  const blogs = await fetchBlogs();

  return (
    <div>
      <BlogList blogs={blogs.data} />
    </div>
  );
}
