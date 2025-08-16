import { useAuth } from "../../contexts/AuthContext";

import { useNavigate } from "react-router";

import __NavigationBar from "./__NavigationBar";

import "./NavigationBar.css";


export default function NavigationBar() {
  const { user, logout, isAuthenticated } = useAuth();
  const nagivate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      nagivate("/");
    } catch (error) {
      console.error("Logout failed", error);
    }
  }

  return (
    <__NavigationBar
      {...{
        isAuthenticated,
        user,
        handleLogout,
      }}
    />
  );
}
