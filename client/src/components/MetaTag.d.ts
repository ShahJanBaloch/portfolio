type MetaTagProps = {
  title: string;
  description: string;
  keywords: string;
};
declare const MetaTag: ({
  title,
  description,
  keywords,
}: MetaTagProps) => import("react").JSX.Element;
export default MetaTag;
