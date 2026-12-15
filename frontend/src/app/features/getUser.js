import apiAxios from "@/utils/axiosUtils";

export const getCurrentUser = async () => {
  try {
    const { data } = await apiAxios.get("/api/validUser");
    console.log("valid data:", data);
    if (data.success) {
      return data.data;
    }
    return null;
  } catch (error) {
    //console.error("User authentication failed:", error);
    return null;
  }
};
