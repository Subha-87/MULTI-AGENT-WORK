import {cert,initializeApp} from "firebase-admin";
import serviceAccount from "../serviceAccountKey.json" with {type:"json"};


//process one:
export const app = initializeApp({
  credential: cert(serviceAccount)
});

