import axios from "axios"

const apiAxios = axios.create({
    baseURL:process.env.NEXT_PUBLIC_SERVER_URL,
    withCredentials:true
})

export default apiAxios