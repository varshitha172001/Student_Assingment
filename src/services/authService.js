import axios from "axios";
import config from "../config/config";

const { API_BASE_URL, ENDPOINTS} = config;

export const loginUser = async (data) => {
    const res = await axios.post(
        `${API_BASE_URL}${ENDPOINTS.AUTH}/login`,
        data
    );
    return res.data;
};

export const registerUser = async (data) => {
    const res = await axios.post(
        `${API_BASE_URL}${ENDPOINTS.AUTH}/register`,
        data
    );
    return res.data;
};