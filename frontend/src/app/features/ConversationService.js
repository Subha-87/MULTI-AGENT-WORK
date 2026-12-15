import apiAxios from "@/utils/axiosUtils"

export const createConversation = async() => {
    try {
        const {data} = await apiAxios.post("/api/chat/create-conversation")
        console.log(data)
        return data.data
    } catch (error) {
        console.error(error)
    }
}


export const getConversation = async() => {
    try {
        const {data} = await apiAxios.get("/api/chat/get-conversations")
        console.log(data)
        return data
    } catch (error) {
        console.error(error)
        return []
    }
}