export const getCurrentUser = async(req,resp) => {
    try {
        return resp.status(200).json({success:true,data:req.user})
    } catch (error) {
        return resp.status(500).json({success:false,error:`get current user error:${error.message}`})
    }
}