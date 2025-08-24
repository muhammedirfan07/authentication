import commonAPI from "./commonApi";
import SERVERURL from "./serverUrl";

export const registerAPI = async(reqBody)=>{
    return await commonAPI('POST',`${SERVERURL}/register`,reqBody)
}
export const loginApi =async(reqbody)=>{
    return await commonAPI("POST",`${SERVERURL}/login`,reqbody)
}