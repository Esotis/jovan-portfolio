import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container detail">
      <h1 className="shift-text">Page not found</h1>
      <p className="meta">The page you are looking for does not exist.</p>
      <Link href="/" className="back">Back to home</Link>
    </div>
  );
}
