const Base_Url = import.meta.env.VITE_BASE_URL;

const api = {
    user:{
       register:Base_Url+"/user/register",
       login:Base_Url+"/user/login"
    }
}
export default api