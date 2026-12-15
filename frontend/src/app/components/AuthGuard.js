
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "@/app/features/getUser";

const AuthGuard = ({ children, requireAuth = true }) => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const verifyUser = async () => {
      const currentUser = await getCurrentUser();

      if (!mounted) return;

      if (requireAuth && !currentUser) {
        router.replace("/");
        return;
      }

      if (!requireAuth && currentUser) {
        router.replace("/chat");
        return;
      }

      setUser(currentUser);
      setLoading(false);
    };

    verifyUser();

    return () => {
      mounted = false;
    };
  }, [router, requireAuth]);

  if (loading) {
    return <div>Checking authentication...</div>;
  }

  return children;
};

export default AuthGuard;
