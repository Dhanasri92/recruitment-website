import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import API from "../services/api";

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(
        "careerBridgeUser",
      );

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch {
      localStorage.removeItem("careerBridgeUser");
      localStorage.removeItem("careerBridgeToken");
    } finally {
      setLoading(false);
    }
  }, []);

  const setDemoUser = (demoUser, rememberMe = false) => {
    setUser(demoUser);

    localStorage.setItem(
      "careerBridgeUser",
      JSON.stringify(demoUser),
    );

    localStorage.setItem(
      "careerBridgeToken",
      "frontend-demo-token",
    );

    localStorage.setItem(
      "careerBridgeDemoMode",
      "true",
    );

    localStorage.setItem(
      "careerBridgeRememberMe",
      rememberMe ? "true" : "false",
    );
  };

  const login = async (credentials) => {
    try {
      const response = await API.post(
        "/auth/login",
        credentials,
      );

      const payload =
        response.data?.data ?? response.data;

      const authenticatedUser =
        payload?.user ?? payload;

      if (!authenticatedUser) {
        throw new Error("Login response missing user data");
      }

      const token =
        payload?.token ??
        response.headers?.authorization?.replace(
          "Bearer ",
          "",
        );

      if (token) {
        localStorage.setItem(
          "careerBridgeToken",
          token,
        );
      }

      localStorage.setItem(
        "careerBridgeUser",
        JSON.stringify(authenticatedUser),
      );

      localStorage.removeItem("careerBridgeDemoMode");
      setUser(authenticatedUser);

      return authenticatedUser;
    } catch (error) {
      const email =
        (credentials?.email || "").toLowerCase();
      const password = credentials?.password || "";

      if (
        email === "applicant@careerbridge.com" &&
        password === "Applicant@123"
      ) {
        const demoUser = {
          id: "demo-applicant-001",
          name: "Demo Applicant",
          email: "applicant@careerbridge.com",
          role: "applicant",
        };

        setDemoUser(demoUser, false);
        return demoUser;
      }

      if (
        email === "admin@careerbridge.com" &&
        password === "Admin@123"
      ) {
        const demoUser = {
          id: "demo-admin-001",
          name: "CareerBridge Admin",
          email: "admin@careerbridge.com",
          role: "admin",
        };

        setDemoUser(demoUser, false);
        return demoUser;
      }

      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const response = await API.post(
        "/auth/register",
        userData,
      );

      const payload =
        response.data?.data ?? response.data;

      if (payload?.token) {
        localStorage.setItem(
          "careerBridgeToken",
          payload.token,
        );
      }

      if (payload?.user) {
        localStorage.setItem(
          "careerBridgeUser",
          JSON.stringify(payload.user),
        );
        setUser(payload.user);
      }

      return payload;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("careerBridgeToken");
    localStorage.removeItem("careerBridgeUser");
    localStorage.removeItem("careerBridgeDemoMode");
    localStorage.removeItem("careerBridgeRememberMe");

    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      setDemoUser,
      login,
      register,
      logout,
    }),
    [user, loading],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider.",
    );
  }

  return context;
}

export default AuthProvider;