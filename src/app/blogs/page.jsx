import Link from "next/link";

import { Roboto } from "next/font/google";

const roboto = Roboto({
  weight: "400",
  subsets: ["latin"],
});

const BlogsPage = () => {
  const blogs = [
    {
      id: 1,
      title: "Getting Started with React",
      author: "John Doe",
      category: "Web Development",
      image: "https://i.ibb.co/3YQd5JH/react-blog.jpg",
      publishedDate: "2026-05-20",
      readTime: "5 min read",
      description:
        "Learn the basics of React, component structure, props, state management, and how to build modern user interfaces efficiently.",
    },
    {
      id: 2,
      title: "Mastering Tailwind CSS",
      author: "Sarah Khan",
      category: "CSS Framework",
      image: "https://i.ibb.co/7QpKsCX/tailwind-blog.jpg",
      publishedDate: "2026-05-18",
      readTime: "7 min read",
      description:
        "Discover how Tailwind CSS can speed up your workflow and help you create responsive and modern designs with utility-first classes.",
    },
    {
      id: 3,
      title: "Why Next.js is the Future",
      author: "Alex Smith",
      category: "Frontend",
      image: "https://i.ibb.co/Jm1K6sB/nextjs-blog.jpg",
      publishedDate: "2026-05-15",
      readTime: "6 min read",
      description:
        "Explore the powerful features of Next.js including server-side rendering, routing, SEO optimization, and API integration.",
    },
    {
      id: 4,
      title: "MongoDB for Beginners",
      author: "Emily Johnson",
      category: "Database",
      image: "https://i.ibb.co/2d6V9xD/mongodb-blog.jpg",
      publishedDate: "2026-05-12",
      readTime: "8 min read",
      description:
        "A beginner-friendly guide to MongoDB covering collections, documents, CRUD operations, and integration with Node.js applications.",
    },
  ];
  return (
    <div className={`container mx-auto ${roboto.className}`}>
      <h2 className="text-4xl font-bold my-4">Blogs</h2>
      {blogs.map((blog) => (
        <div key={blog.id}>
          <h3 className="text-3xl font-bold my-2">{blog.title}</h3>
          <Link href={`/blogs/${blog.id}`} className="btn">
            Show Details
          </Link>
        </div>
      ))}
    </div>
  );
};

export default BlogsPage;
