import { useState } from "react";
import AuthForm from "../components/AuthForm";
import Message from "../components/Message";
import { loginUser } from "../services/authService";

export default function LoginPage({ onAuthSuccess }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const login = async (payload) => {
    setLoading(true);
    setMessage("");

    try {
      const data = await loginUser(payload);
      onAuthSuccess(data);
      setMessageType("success");
      setMessage("Signed in successfully.");
    } catch (error) {
      setMessageType("error");
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="endpoint-page">
      <p className="eyebrow">POST /api/auth/login</p>
      <h2>Sign in</h2>
      <p>Use an existing account to receive a JWT for protected requests.</p>
      <AuthForm loading={loading} submitLabel="Sign in" onSubmit={login} />
      <Message type={messageType}>{message}</Message>
    </section>
  );
}
