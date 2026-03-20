interface PageHeaderProps {
  title: string;
  description?: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="px-6 py-12 md:py-16 bg-gray-50 border-b">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {title}
        </h1>
        {description && (
          <p className="text-lg md:text-xl text-gray-600">{description}</p>
        )}
      </div>
    </div>
  );
}
