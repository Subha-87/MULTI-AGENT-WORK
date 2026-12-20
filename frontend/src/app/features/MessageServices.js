import apiAxios from "@/utils/axiosUtils"

export const sendMessage = async(payload) => {
    try {
        const {data} = await apiAxios.post("/api/agent/askAI/chat",payload)
        console.log("AI Response:",data)
        return data
    } catch (error) {
        console.error(error.message)
        throw new Error("Something Wrong")
    }
}