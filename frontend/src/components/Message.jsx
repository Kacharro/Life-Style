export default function Message({ children, type = "error" }) {
  if (!children) {
    return null;
  }

  return <p className={type === "success" ? "message success" : "message"}>{children}</p>;
}
