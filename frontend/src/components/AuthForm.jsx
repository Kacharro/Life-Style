import { useState } from "react";

export default function AuthForm({ includeName = false, loading, submitLabel, onSubmit }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = (event) => {
    event.preventDefault();
    onSubmit(includeName ? form : { email: form.email, password: form.password });
  };

  return (
    <form className="auth-form" onSubmit={submit}>
      {includeName && (
        <label>
          Name
          <input
            name="name"
            value={form.name}
            onChange={updateField}
            placeholder="Jane Smith"
            autoComplete="name"
            required
          />
        </label>
      )}

      <label>
        Email
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={updateField}
          placeholder="jane@example.com"
          autoComplete="email"
          required
        />
      </label>

      <label>
        Password
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={updateField}
          placeholder="At least 6 characters"
          autoComplete={includeName ? "new-password" : "current-password"}
          minLength={6}
          required
        />
      </label>

      <button type="submit" disabled={loading}>
        {loading ? "Please wait..." : submitLabel}
      </button>
    </form>
  );
}
