"use client";

import { useDispatch } from "react-redux";
import {
  SideBarTop,
  SideBarMain,
  SideBarBottom,
} from "./SidebarComp/SideBarComp";

import { useEffect } from "react";
import { getCurrentUser } from "@/app/features/getUser";
import { setUserData } from "@/redux/userSlice";

import "./SidebarComp/SidebarComp.css";

const Sidebar = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const getUser = async () => {
      try {
        const data = await getCurrentUser();
        dispatch(setUserData(data));
      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    };

    getUser();
  }, [dispatch]);

  return (
    <>
      <div className="sidebarTop">
        <SideBarTop />
      </div>

      <div className="sidebarHistory">
        <SideBarMain />
      </div>

      <div className="sidebarBottom">
        <SideBarBottom />
      </div>
    </>
  );
};

export default Sidebar;