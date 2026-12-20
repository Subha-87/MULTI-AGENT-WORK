"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@mui/material";
import { signOut } from "firebase/auth";
import { auth } from "@/utils/firebase";
import apiAxios from "@/utils/axiosUtils";
import { IconButton } from "@mui/material";
import { LogOut } from "lucide-react";

export default function Logout() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setLoading(true);
      //Destroy Backend Session//
      const resposne = await apiAxios.post("/api/auth/User/Userlogout");
      console.log(resposne);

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
    <IconButton
      onClick={handleLogout}
      title="Logout"
      sx={{
        color: "#9999a5",
        borderRadius: "9px",
        "&:hover": {
          color: "#ff7777",
          background: "rgba(255, 80, 80, 0.1)",
        },
      }}
    >
      <LogOut size={18} />
    </IconButton>
  );
}
