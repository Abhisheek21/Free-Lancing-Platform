import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
    profilePic: "/images/default-profile.jpg",
    role: "Freelancer",
    joinedDate: "Jan 2024",
    bio: "Experienced UI/UX Designer specializing in user-friendly designs.",
    skills: ["UI/UX", "Figma", "React", "CSS"],
  });

  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
};
