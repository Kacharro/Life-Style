import { useState } from "react";
import AuthForm from "../components/AuthForm";
import Message from "../components/Message";
import { registerUser } from "../services/authService";

export default function RegisterPage({ onAuthSuccess }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const register = async (payload) => {
    setLoading(true);
    setMessage("");

    try {
      const data = await registerUser(payload);
      onAuthSuccess(data);
      setMessageType("success");
      setMessage("Account created successfully.");
    } catch (error) {
      setMessageType("error");
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="endpoint-page">
      <p className="eyebrow">POST /api/auth/register</p>
      <h2>Create account</h2>
      <p>Create a user and receive a JWT immediately after registration.</p>
      <AuthForm includeName loading={loading} submitLabel="Create account" onSubmit={register} />
      <Message type={messageType}>{message}</Message>
    </section>
  );
}
