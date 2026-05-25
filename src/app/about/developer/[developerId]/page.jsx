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

const DeveloperDetails = async ({ params }) => {
  const { developerId } = await params;
  const developer = developers.find(
    (developer) => developer.id === parseInt(developerId),
  );
  console.log(developerId, developer);
  return (
    <div className="m-4">
      {developer ? (
        <div className="p-4 rounded-xl bg-gray-700 space-y-4 shadow-2xl hover:bg-gray-600 transition">
          <h2>{developer.author}</h2>
          <p>{developer.description}</p>
        </div>
      ) : (
        <h2 className="text-4xl font-bold">
          Developer Details coming soon....
        </h2>
      )}
    </div>
  );
};

export default DeveloperDetails;
