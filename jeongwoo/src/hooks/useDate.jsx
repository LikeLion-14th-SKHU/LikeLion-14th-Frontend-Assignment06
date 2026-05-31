import { useState, useEffect } from "react";

export default function useDate() {
  const [date, setDate] = useState("");

  useEffect(() => {
    const today = new Date();

    const formattedDate = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일`;

    setDate(formattedDate);
  }, []);

  return date;
}