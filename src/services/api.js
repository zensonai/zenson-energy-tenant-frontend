import axios from "axios";
import { getDeviceId } from "../utils/deviceId";

const API = axios.create({
    baseURL: import.meta.env.VITE_APP_API,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

let refreshPromise = null;

API.interceptors.request.use(
    (config) => {
        const deviceId = getDeviceId();
        const accessToken = localStorage.getItem("access_token");

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        config.headers["x-device-id"] = deviceId;

        return config;
    },
    (error) => Promise.reject(error)
);

API.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry &&
            !originalRequest.url?.includes("/auth/login") &&
            !originalRequest.url?.includes("/auth/register") &&
            !originalRequest.url?.includes("/auth/refresh-token")
        ) {
            originalRequest._retry = true;

            const refreshToken = localStorage.getItem("refresh_token");

            if (!refreshToken) {
                localStorage.removeItem("access_token");
                localStorage.removeItem("refresh_token");
                window.location.href = "/";
                return Promise.reject(error);
            }

            try {
                if (!refreshPromise) {
                    refreshPromise = axios.post(
                        `${import.meta.env.VITE_APP_API}/auth/refresh-token`,
                        { refreshToken },
                        {
                            headers: {
                                "Content-Type": "application/json",
                                "x-device-id": getDeviceId(),
                            },
                        }
                    ).then((response) => {
                        const newAccessToken = response.data.accessToken;
                        const newRefreshToken = response.data.refreshToken;

                        if (!newAccessToken || !newRefreshToken) {
                            throw new Error("Invalid refresh token response");
                        }

                        localStorage.setItem("access_token", newAccessToken);
                        localStorage.setItem("refresh_token", newRefreshToken);

                        return newAccessToken;
                    }).finally(() => {
                        refreshPromise = null;
                    });
                }

                const newAccessToken = await refreshPromise;

                originalRequest.headers = {
                    ...originalRequest.headers,
                    Authorization: `Bearer ${newAccessToken}`,
                };

                return API(originalRequest);

            } catch (err) {
                localStorage.removeItem("access_token");
                localStorage.removeItem("refresh_token");
                window.location.href = "/";
                return Promise.reject(err);
            }
        }

        return Promise.reject(error);
    }
);

export default API;