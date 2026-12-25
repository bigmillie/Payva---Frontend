interface ArticleContentRendererProps {
  html: string;
  /** "local" articles live in the website code and render exactly as written. */
  variant?: "zoho" | "local";
}

const ArticleContentRenderer = ({ html, variant = "zoho" }: ArticleContentRendererProps) => {
  return (
    <div
      className={
        variant === "local" ? "local-article-content" : "zoho-article-content text-slate-700"
      }
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default ArticleContentRenderer;
