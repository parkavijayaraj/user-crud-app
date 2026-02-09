import { useEffect, useState } from "react";
import { getUsers, createUser, deleteUser } from "./services/api";
import UserForm from "./components/UserForm";

export default function App() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({});

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  const handleSubmit = async () => {
    await createUser(formData);
    setFormData({});
    loadUsers();
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div>
      <h2>User Management</h2>
      <UserForm data={formData} setData={setFormData} />
      <button onClick={handleSubmit}>Create User</button>

      <ul>
        {users.map((u: any) => (
          <li key={u.id}>
            {u.firstName} {u.lastName}
            <button onClick={() => deleteUser(u.id).then(loadUsers)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}


