import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";

function ThemeToggle() {

  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      className="btn btn-warning ms-3"
      onClick={toggleTheme}
    >
      {darkMode ? <FaSun /> : <FaMoon />}
    </button>
  );
}

export default ThemeToggle;