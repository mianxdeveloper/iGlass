import { useParams } from "react-router-dom";
import { posts } from "../data/posts";

export default function CaseStudy() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="px-[10%] py-[10%] max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center">Case Study not found</h1>
      </div>
    );
  }

  return (
    <div className="px-[10%] py-[10%] max-w-4xl mx-auto">
      {/* cover image */}
      <img
        src={post.image}
        alt={post.title}
        className="rounded-2xl mb-8 w-full shadow-lg"
      />

      {/* heading */}
      <h1 className="text-5xl font-bold mb-4 text-indigo-700">{post.title}</h1>

      {/* subtitle */}
      <p className="text-xl text-gray-600 mb-8">{post.subtitle}</p>

      {/* content */}
      <div className="max-w-none">
        {post.content.map((block, idx) => {
          switch (block.type) {
            case "heading1":
              return (
                <h1
                  key={idx}
                  className="text-4xl font-bold mt-10 mb-6 text-indigo-700"
                >
                  {block.text}
                </h1>
              );
            case "heading2":
              return (
                <h2
                  key={idx}
                  className="text-3xl font-bold mt-8 mb-4 text-indigo-700"
                >
                  {block.text}
                </h2>
              );
            case "heading3":
              return (
                <h3
                  key={idx}
                  className="text-2xl font-semibold mt-6 mb-3 text-indigo-700"
                >
                  {block.text}
                </h3>
              );
            case "paragraph":
              return (
                <p key={idx} className="text-lg leading-relaxed mb-4">
                  {block.text}
                </p>
              );
            case "list":
              return (
                <ul key={idx} className="list-disc pl-6 mb-4">
                  {block.items?.map((item, i) => (
                    <li key={i} className="mb-2 font-medium">
                      {item}
                    </li>
                  ))}
                </ul>
              );
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
}
