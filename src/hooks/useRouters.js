import { useEffect, useState } from "react";
import { subscribeRouters } from "../firebase/routers";

export function useRouters() {
  const [routers, setRouters] = useState([]);

  useEffect(() => {
    const unsub = subscribeRouters(setRouters);
    return unsub;
  }, []);

  return routers;
}
