import { useState, useEffect } from "react";

export default function useClock() {
  const [timeString, setTimeString] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeString(now.toLocaleTimeString());
    };
    updateClock();
    const intervalId = setInterval(updateClock, 1000);

    return () => {
      console.log("[Clock] cleanup: clearInterval 실행");
      clearInterval(intervalId);
    };
  }, []);

  return timeString;
}