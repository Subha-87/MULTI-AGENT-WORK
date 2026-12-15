"use client";
import { Button } from "@mui/material";

import apiAxios from "@/utils/axiosUtils";

import { useRouter } from "next/navigation";
import { loginWithGoogle } from "./LoginLogic";

const LoginPage = () => {
  const router = useRouter();
  const handleLogin = async () => {
    try {
      const token = await loginWithGoogle();
      const { data } = await apiAxios.post("/api/auth/User/Userlogin", {
        token,
      });
      console.log(data); // user information //
      if (data.success) {
        router.push("/chat");
      }
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <Button variant="contained" color="success" onClick={handleLogin}>
        Continue With Google
      </Button>
    </div>
  );
};

export default LoginPage;
