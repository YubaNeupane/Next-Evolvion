import { pageData } from "@/data/pages";
import { PageSection } from "@/components/organisms/PageSection";

interface PageTemplateProps {
  slug: string;
}

export function PageTemplate({ slug }: PageTemplateProps) {
  const page = pageData[slug];

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
          <p className="text-muted-foreground">
            The page you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {page.sections.map((section, index) => (
        <PageSection key={section.id} section={section} index={index} />
      ))}
    </div>
  );
}
