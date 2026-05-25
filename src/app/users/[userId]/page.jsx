const UserDetails = async ({ params }) => {
  const { userId } = await params;
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`,
  );
  const user = await res.json();
  console.log(user, userId);
  return (
    <div className="p-4 shadow bg-gray-700 w-1/2 mx-auto my-8 rounded-xl space-y-4">
      <p>Id: {user.id}</p>
      <h2>Name: {user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
    </div>
  );
};

export default UserDetails;
