import { BACKEND_URL } from "./constants";
import axios from 'axios'

export const axiosRequest = axios.create({
    baseURL: BACKEND_URL,
    withCredentials: true,
})

export const axiosPrivate = axios.create({
    baseURL: BACKEND_URL,
    withCredentials: true,
})

