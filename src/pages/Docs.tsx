import { useEffect } from "react";
import Contributing from "../Site-Components/Contributing";

// Developer docs: how to add a template. It lives on its own page so the home page
// stays about making a CV.
export default function Docs() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Docs - Make your own template | Quick CV";
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="min-h-screen bg-[#13131A]">
      <Contributing />
    </div>
  );
}
