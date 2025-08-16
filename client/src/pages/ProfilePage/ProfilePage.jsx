import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

import { useAuth } from "../../contexts/AuthContext";
import { gameAPI } from "../../services/api.mjs";
import __ProfilePage from "./__ProfilePage";

import "./ProfilePage.css";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [gameHistory, setGameHistory] = useState([]);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/");
      return;
    }
    fetchGameHistory();
  }, [isAuthenticated, navigate]);

  const fetchGameHistory = async () => {
    setLoading(true);
    try {
      const history = await gameAPI.history();
      setGameHistory(history);
    } catch (err) {
      console.error("Failed Fetch History", err)
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const __props = {
    user,
    isAuthenticated,
    gameHistory,
    message,
    loading,
    fetchGameHistory,
  };

  return <__ProfilePage {...__props} />;
}
