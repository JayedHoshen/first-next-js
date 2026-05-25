import Link from "next/link";

const DeveloperPage = () => {
  const developers = [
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
    <div>
      <h1 className="my-5 text-center text-5xl">All developers</h1>
      <div className="container mx-auto my-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {developers.map((developer) => (
          <div
            key={developer.id}
            className="p-4 rounded-xl bg-gray-700 space-y-4 shadow-2xl hover:bg-gray-600 transition"
          >
            <h2 className="text-4xl">{developer.author}</h2>
            <p>{developer.description}</p>
            <Link href={`/about/developer/${developer.id}`} className="btn">
              Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeveloperPage;
