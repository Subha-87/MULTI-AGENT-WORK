import AuthGuard from "../components/AuthGuard";
export default function PublicLayout({ children }) {
  return <AuthGuard requireAuth={false}>{children}</AuthGuard>;
}
