"use client";
import { Button } from "@mui/material";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../utils/firebase";
import apiAxios from "@/utils/axiosUtils";

import { useRouter } from "next/navigation";

const Client = () => {
  const router = useRouter();

  //2. Send Google Auth token to backend and get Valid User Information //
  const handleLogin = async (token) => {
    try {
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
  //1. Login with Google and get auth token from Google // send this token to API call
  const googleLogin = async () => {
    const data = await signInWithPopup(auth, googleProvider);
    console.log("firebase Data:", data);
    const token = await data.user.getIdToken();
    //console.log(token)
    await handleLogin(token);
  };
  return (
    <div>
      <Button variant="contained" color="success" onClick={googleLogin}>
        Continue With Google
      </Button>
    </div>
  );
};

export default Client;
