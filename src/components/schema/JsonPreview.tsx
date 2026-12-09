interface JsonPreviewProps {
  json: string;
}

export function JsonPreview({ json }: JsonPreviewProps) {
  const lines = json.split("\n");

  return (
    <div className="min-h-[430px] overflow-auto bg-code px-5 py-5 sm:px-6" aria-label="Generated JSON-LD code">
      <pre className="min-w-max font-mono text-[13px] leading-7 text-code-foreground">
        {lines.map((line, index) => (
          <div key={`${index}-${line}`} className="flex">
            <span className="w-9 shrink-0 select-none pr-4 text-right text-code-muted" aria-hidden="true">{index + 1}</span>
            <code className="whitespace-pre">{line || " "}</code>
          </div>
        ))}
      </pre>
    </div>
  );
}
