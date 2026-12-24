import { createContext, useContext } from "react";

export const DesignSystemContext = createContext(null);

export const useDesignSystem = () => {
    const context = useContext(DesignSystemContext);
    if (!context) {
        throw new Error(
            "useDesignSystem must be used within DesignSystemProvider.",
        );
    }
    return context;
};
