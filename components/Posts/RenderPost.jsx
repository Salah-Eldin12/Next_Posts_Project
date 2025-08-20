import Link from "next/link";

export default async function RenderPost({ posts }) {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const RenderPosts = posts.map((post) => {
    return (
      <div
        key={post.id}
        className="card card-dash bg-base-100 w-full m-2 border rounded-lg shadow-md"
      >
        <div className="card-body">
          <span className="badge badge-xs !gap-1 bg-gray-300 !p-2 rounded-lg">
            created at
            <p className="">
              {post.createdAt.toLocaleDateString("en-US", {
                day: "numeric",
                month: "numeric",
                year: "numeric",
              })}
            </p>
          </span>
          <h2 className="card-title">{post.title}</h2>
          <p>{post.content}</p>
          <div className="card-actions justify-end">
            <Link href={"/posts/" + post.slug} className="btn btn-secondary">
              View Post
            </Link>
          </div>
        </div>
      </div>
    );
  });

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full">
      {RenderPosts}
    </section>
  );
}
