import { useEffect, useState } from "react";

const indiaYear = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
});

export function copyrightYear(date = new Date()) {
  return Number(indiaYear.format(date));
}

export function nextNewYear(year) {
  return Date.parse(`${year + 1}-01-01T00:00:00+05:30`);
}

export default function CopyrightYear() {
  const [year, setYear] = useState(copyrightYear);

  useEffect(() => {
    let timer;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      const currentYear = copyrightYear(now);
      setYear(currentYear);
      // Cap long waits to stay within browser timer limits.
      timer = setTimeout(refresh, Math.min(86400000, nextNewYear(currentYear) - now.getTime()));
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return year;
}
