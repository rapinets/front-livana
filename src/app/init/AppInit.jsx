import { useEffect, useRef } from "react";
// import { useDispatch } from "react-redux";
import { useRefreshMutation } from "@/features/auth";

export function AppInit() {
  const [refresh] = useRefreshMutation();
  // const dispatch = useDispatch();
  const run = useRef(false);

  useEffect(() => {
    const init = async () => {
      if (run.current) return;
      run.current = true;
      // await refresh().unwrap();
      try {
        await refresh().unwrap();
      } catch (err) {
        console.log("No active session", err);
      }
    };
    init();
  }, [refresh]);

  return null;
}
