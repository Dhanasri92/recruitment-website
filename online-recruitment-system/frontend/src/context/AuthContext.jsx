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
    const response = await API.post(
      "/auth/login",
      credentials,
    );

    const { token, user: authenticatedUser } =
      response.data;

    localStorage.setItem(
      "careerBridgeToken",
      token,
    );

    localStorage.setItem(
      "careerBridgeUser",
      JSON.stringify(authenticatedUser),
    );

    localStorage.removeItem("careerBridgeDemoMode");

    setUser(authenticatedUser);

    return authenticatedUser;
  };

  const register = async (userData) => {
    const response = await API.post(
      "/auth/register",
      userData,
    );

    return response.data;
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