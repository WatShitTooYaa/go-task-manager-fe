import { useEffect, useState } from "react";
import { getToken } from "@/services/auth";

export const useAuth = () => {
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    setIsAuth(!!getToken());
  }, []);

  return { isAuth };
};