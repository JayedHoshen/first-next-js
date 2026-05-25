import Link from "next/link";

export const metadata = {
  title: "All Users",
  description: "all the users information",
};

const UsersPage = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();
  return (
    <div className="container mx-auto">
      <h2 className="text-3xl my-6 text-center">All Users</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="card bg-gray-700 hover:bg-gray-600  text-primary-content hover:-translate-y-1 transition-all"
          >
            <div className="card-body">
              <h2 className="card-title">{user.name}</h2>
              <p>
                A card component has a figure, a body part, and inside body
                there are title and actions parts
              </p>
              <div className="card-actions justify-end">
                <Link href={`/users/${user.id}`} className="btn">
                  Details Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersPage;
