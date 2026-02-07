import {User} from "@prisma/client";
import {axiosInstance} from "@/app/servies/instance";

export const getMe = async () => {
    const {data} = await axiosInstance.get<User>("/auth/me");

    return data;
}