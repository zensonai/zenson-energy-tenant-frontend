import { createContext, useContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [auth, setAuth] = useState({
        accessToken: null,
        id: null,
        user: null,
        role: null,
        tenant: null,
    });

    useEffect(() => {
        const accessToken = localStorage.getItem("access_token");


        if (accessToken) {
            try {
                const decoded = jwtDecode(accessToken);

                const userData = decoded.user || {};

                const email = userData.email || decoded.email || "";
                const username = email.split("@")[0];

                setAuth({
                    accessToken,
                    id: userData.id || decoded.sub,
                    user: {
                        ...userData,
                        id: userData.id || decoded.sub,
                        email,
                        username,
                    },
                    role: userData.role || decoded.role || null,
                    tenant: decoded.tenant || null,
                });

            } catch (error) {
                localStorage.removeItem("access_token");
                localStorage.removeItem("refresh_token");
            }
        }
    }, []);


    const login = (
        accessToken,
        refreshToken
    ) => {
        const decoded = jwtDecode(accessToken);

        const userData = decoded.user || {};

        const email = userData.email || decoded.email || "";
        const username = email.split("@")[0];


        localStorage.setItem("access_token", accessToken);

        localStorage.setItem("refresh_token", refreshToken);

        setAuth({
            accessToken,
            id: userData.id || decoded.sub,
            user: {
                ...userData,
                id: userData.id || decoded.sub,
                email,
                username,
            },
            role: userData.role || decoded.role || null,
        });
    };

    const updateAccessToken = (
        newAccessToken
    ) => {

        const decoded = jwtDecode(newAccessToken);

        const userData = decoded.user || {};

        const email = userData.email || decoded.email || "";

        const username = email.split("@")[0];

        localStorage.setItem("access_token", newAccessToken);


        setAuth({
            accessToken: newAccessToken,
            id: userData.id || decoded.sub,
            user: {
                ...userData,
                id: userData.id || decoded.sub,
                email,
                username,
            },
            role: userData.role || decoded.role || null,
            tenant: decoded.tenant || null,
        });
    };

    const logout = (navigate) => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");

        setAuth({
            accessToken: null,
            id: null,
            user: null,
            role: null,
            tenant: null,
        });

        navigate("/login", { replace: true });
    };

    return (
        <AuthContext.Provider
            value={{
                auth,
                login,
                logout,
                updateAccessToken
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);