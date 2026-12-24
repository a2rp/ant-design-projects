import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { config } from "../../config";

const DocumentTitle = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const route = config.routes.find(({ path }) => path === pathname);

        const title = route?.label || "Page Not Found";

        document.title = `${title} | ${config.website.name}`;
    }, [pathname]);

    return null;
};

export default DocumentTitle;
