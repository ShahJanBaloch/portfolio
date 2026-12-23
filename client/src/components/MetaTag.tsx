import { Helmet, HelmetProvider } from "react-helmet-async";

type MetaTagProps = {
  title: string;
  description: string;
  keywords: string;
};

const MetaTag = ({ title, description, keywords }: MetaTagProps) => {
  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
      </Helmet>
    </HelmetProvider>
  );
};

export default MetaTag;
