"use client";

import { useEffect, useState } from "react";

export default function UserData() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("https://typicode.com")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}
