// src/pages/Blog.tsx
import { Link } from "react-router-dom";
import { posts } from "../data/posts";

export default function Blog() {
  return (
    <div className="w-full pt-[10%] pb-[10%] px-[20%]">
      {/* Top/Bottom 10%, Left/Right 20% padding */}
      <h1 className="text-4xl font-[500] text-center mb-6">
        <i className="ri-book-open-fill" style={{ color: "grey" }}></i> Case
        Studies
      </h1>

      {/* Bento grid layout */}
      <div
        className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          md:grid-cols-3 
          gap-4 
          h-[80vh]
        "
      >
        {posts.slice(0, 6).map((post, index) => (
          <Link
            to={`/case-study/${post.id}`}
            key={post.id}
            className={`group relative rounded-2xl overflow-hidden 
              shadow-xl hover:shadow-2xl transition-transform transform hover:-translate-y-1
              ${index === 0 || index === 5 ? "md:row-span-2" : ""} 
              ${index === 1 ? "md:col-span-2" : ""}
            `}
          >
            {/* image */}
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />

            {/* faded gradient overlay behind the text */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

            {/* text on top */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h2 className="text-xl font-semibold text-white drop-shadow-lg">
                {post.title}
              </h2>
              <p className="text-gray-200 drop-shadow">{post.subtitle}</p>
              <span className="mt-2 inline-block text-indigo-300 group-hover:underline">
                Learn More →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
