import { useState } from "react";

const UsersList = () => {
  const [users] = useState([
    { id: 1, fullname: "Alice" },
    { id: 2, fullname: "Bob" },
    { id: 3, fullname: "Riya" },
  ]);

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {users.map((user, index) => (
          <li key={user.id}>
            {index + 1}. {user.fullname}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UsersList;
