import { Helmet } from "react-helmet-async";

type MetaTagProps = {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
};

export function MetaTag({
  title,
  description,
  keywords,
  image,
  type = "website",
  noindex = false,
}: MetaTagProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      {image ? <meta property="og:image" content={image} /> : null}
      <meta name="twitter:card" content={image ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image ? <meta name="twitter:image" content={image} /> : null}
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : null}
    </Helmet>
  );
}

export default MetaTag;