import { useContext } from "react";
import ThemeContext from "../context/themeContext.js";

const useThemeState = () => {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useThemeState must be used inside ThemeProvider.");
    }

    return context;
};

export default useThemeState;
