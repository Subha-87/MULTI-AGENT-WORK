"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@mui/material";
import { signOut } from "firebase/auth";
import { auth } from "@/utils/firebase";
import apiAxios from "@/utils/axiosUtils";

export default function Logout() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setLoading(true);
      //Destroy Backend Session//
      const resposne = await apiAxios.post("/api/auth/User/Userlogout"); 
      console.log(resposne)

      // Clear Firebaseclient authentication//
      await signOut(auth);
      //Redirect to Login//
      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
      setLoading(false);
    }
  };

  return (
    <Button
      variant="outlined"
      color="error"
      onClick={handleLogout}
      disabled={loading}
    >
      {loading ? "Logging out..." : "Logout"}
    </Button>
  );
}
