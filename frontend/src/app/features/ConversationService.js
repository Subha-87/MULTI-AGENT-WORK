import apiAxios from "@/utils/axiosUtils";

export const createConversation = async () => {
  try {
    const { data } = await apiAxios.post("/api/chat/create-conversation");
    console.log("conversation:",data);
    return data.data;
  } catch (error) {
    console.error(error);
  }
};

export const getConversation = async () => {
  try {
    const { data } = await apiAxios.get("/api/chat/get-conversations");
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
};


export const updateConversation = async(payload) => {
  try {
    const {data}= await apiAxios.put("/api/chat/update-conversations",payload)
    return data.data
  } catch (error) {
    console.error(error);
    return [];
  }
}

export const getMessages = async (conv_id) => {
  try {
    const { data } = await apiAxios.get(`/api/chat/get-messages/${conv_id}`);
    console.log("Message:",data);
    return data.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};
