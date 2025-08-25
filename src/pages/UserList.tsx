// UsersList.tsx
import { Link } from "react-router-dom";

// TODO2: กำหนด Type สำหรับ user และ props ของ component
interface User {
  id: number;
  name: string;
}

interface UsersListProps {
  users: User[];
}

const UsersList = ({ users }: UsersListProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Users List</h1>
      <ul className="list-none p-0">
        {users.map((user) => (
          <li key={user.id} className="my-2 text-lg">
            {user.name}
          </li>
        ))}
      </ul>
      <Link to="/">
        <button className="mt-6 px-4 py-2 bg-blue-500 rounded hover:bg-blue-600 transition">
          Back to Home
        </button>
      </Link>
    </div>
  );
};

export default UsersList;

