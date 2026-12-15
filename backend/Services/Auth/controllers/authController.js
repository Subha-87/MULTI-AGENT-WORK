import { getAuth } from "firebase-admin/auth";
import { randomUUID } from "node:crypto";
import { app } from "../Config/firebase.js";

import User from "../models/userModel.js";
import redis from "../../../shared/redis/redis.js";

const createSession = async (user, resp) => {
  const sessionId = randomUUID();

  const sessionData = {
    userId: user._id.toString(),
    name: user.name,
    email: user.email,
    avatar: user.avatar,
  };

  try {
    const redisResult = await redis.set(
      `session-${sessionId}`,
      JSON.stringify(sessionData),
      "EX",
      7 * 24 * 60 * 60,
    );

    if (redisResult !== "OK") {
      throw new Error("Redis session creation failed");
    }

    console.log("Redis session created successfully");
  } catch (error) {
    console.error("Redis Session Error:", error.message);

    throw new Error(`Session creation failed: ${error.message}`);
  }

  resp.cookie("session", sessionId, {
    httpOnly: true,
    secure: false, // Set true with HTTPS in production
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  });
};

export const login = async (req, resp) => {
  try {
    const { token } = req.body;

    if (!token) {
      return resp.status(400).json({
        success: false,
        message: "Firebase token is required",
      });
    }

    const decoded = await getAuth(app).verifyIdToken(token);
  
    //console.log(decoded);

    let user = await User.findOne({
      firebaseUid: decoded.uid,
    });

    let isNewUser = false;

    // Create user if not registered
    if (!user) {
      user = await User.create({
        firebaseUid: decoded.uid,
        name: decoded.name,
        email: decoded.email,
        avatar: decoded.picture,
      });

      isNewUser = true;
    }

    // Create Redis session for both new and existing users
    await createSession(user, resp);

    return resp.status(isNewUser ? 201 : 200).json({
      success: true,
      isNewUser,
      message: isNewUser ? "Registration successful" : "Login Successfull",
      data: user,
    });
  } catch (error) {
    console.error("Login Error:", error);

    return resp.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};


// Process :2
export const loginControl = async (req, resp) => {
  try {
    const decoded = req.user;
    let user = await User.findOne({
      firebaseUid: decoded.uid,
    });

    let isNewUser = false;

    // Create user if not registered
    if (!user) {
      user = await User.create({
        firebaseUid: decoded.uid,
        name: decoded.name,
        email: decoded.email,
        avatar: decoded.picture,
      });

      isNewUser = true;
    }

    // Create Redis session for both new and existing users
    await createSession(user, resp);

    return resp.status(isNewUser ? 201 : 200).json({
      success: true,
      isNewUser,
      message: isNewUser ? "Registration successful" : "Login Successfull",
      data: user,
    });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};

export const logOut = async (req, resp) => {
  try {
    //console.log(req.cookies)
    const sessionId = req.cookies?.session;
    console.log("Logout session:", sessionId);

    if (!sessionId)
      return resp
        .status(404)
        .json({ success: false, message: "Session Cookie Not Found" });

    // Delete Redis session
    const deleted = await redis.del(`session-${sessionId}`);

    // Clear browser cookie
    resp.clearCookie("session", {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      path: "/",
    });

    return resp.status(200).json({
      success: true,
      message: "Session & Cookie clear successful from redis",
      sessionDeleted: deleted === 1,
    });
  } catch (error) {
    console.error("Logout Error:", error);

    return resp.status(500).json({
      success: false,
      message: "Logout failed",
    });
  }
};
