import { useState, useEffect } from "react";
import User from "../components/User";

export default function HomePage() {
  const [users, setUsers] = useState([]);
  console.log(users);

  useEffect(() => {
    getUsers();
    
    
    async function getUsers() {
      const data = localStorage.getItem("users");

      let usersData = [];
      if (data) {
        usersData = JSON.parse(data);
      } else {
        usersData = await fetchUsers();
      }

      console.log(userData);
      setUsers(usersData);
    }
  }, []);

  async function fetchUsers() {
    const response = await fetch("");
    const data = await response.json();
    localStorage.setItem("users", JSON.stringify(data));
    return data.users;
  }

  return (
    <div className="page">
      <section className="grid">
              {users.map(user => (
                <User key={user.id} user={user} />
              ))}
            </section>
    </div>
  );
}
