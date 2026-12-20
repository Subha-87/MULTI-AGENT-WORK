import axios from 'axios';
export const getMessages = async(conv_id) => {
    try {
        const {data} = await axios.get(`${process.env.CHAT_SERVICE_URL}/get-messages/${conv_id}`);
        return data.data
    } catch (error) {
        console.error(error)
        return null
    }
}