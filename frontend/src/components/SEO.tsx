import { useEffect } from "react";

type SEOProps = {
  title: string;
  description: string;
  noIndex?: boolean;
};

function SEO({
  title,
  description,
  noIndex = false,
}: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} | HakunaMatata Pet Shop`;

    document.title = fullTitle;

    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);

    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", fullTitle);

    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);

    document
      .querySelector('meta[name="robots"]')
      ?.setAttribute(
        "content",
        noIndex ? "noindex, nofollow" : "index, follow"
      );
  }, [title, description, noIndex]);

  return null;
}

export default SEO;