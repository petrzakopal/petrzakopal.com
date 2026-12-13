import {
    type RouteConfig,
} from "@react-router/dev/routes";
import { flatRoutes } from "@react-router/fs-routes";


// file based routing using specified directory
export default flatRoutes({
    rootDirectory: "pages"
}) satisfies RouteConfig;
