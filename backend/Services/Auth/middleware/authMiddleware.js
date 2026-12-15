import {app} from "../Config/firebase.js"

const verifyFirebaseToken = async (req, resp, next) => {
  try {
    const token = req.headers.authorization?.split("")[1];
    if (!token) {
      return resp.status(401).json({
        message: "No token provided",
      });
    }
    const decodedToken = await app.verifyIdToken(token); // instead of jwt here use firebase //
    req.user = decodedToken;
    next();
  } catch (error) {
    return resp.status(401).json({
      message: "Invalid token",
    });
  }
};

export default verifyFirebaseToken
