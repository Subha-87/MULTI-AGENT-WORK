// Login With Google//
import { signInWithPopup,GoogleAuthProvider } from "firebase/auth";
import { auth } from "@/utils/firebase";


const provider = new GoogleAuthProvider()


export const loginWithGoogle = async() => {
    const result = await signInWithPopup(auth,provider)
    //console.log(result)
    const user = result.user
    const token = await user.getIdToken()
    //console.log(token)
    localStorage.setItem("token", token);
    return token
}