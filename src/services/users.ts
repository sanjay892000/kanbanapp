import axios from "axios";
import type { User } from "../types";

export async function fetchUsers(): Promise<User[]> {
  const { data } = await axios.get("https://dummyjson.com/users?limit=30", {
    timeout: 10000,
  });
  
  return data.users.map(
    (u: {
      id: number;
      firstName: string;
      lastName: string;
      email: string;
      image: string;
    }) => ({
      id: u.id,
      firstName: u.firstName,
      lastName: u.lastName,
      email: u.email,
      image: u.image,
    }),
  );
}
