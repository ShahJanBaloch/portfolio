import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Helmet, HelmetProvider } from "react-helmet-async";
const MetaTag = ({ title, description, keywords }) => {
    return (_jsx(HelmetProvider, { children: _jsxs(Helmet, { children: [_jsx("title", { children: title }), _jsx("meta", { name: "description", content: description }), _jsx("meta", { name: "keywords", content: keywords })] }) }));
};
export default MetaTag;
