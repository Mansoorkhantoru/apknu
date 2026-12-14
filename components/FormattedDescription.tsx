import React from "react";

interface FormattedDescriptionProps {
  text: string;
}

function renderInlineBold(line: string): React.ReactNode[] {
  const parts = line.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-gray-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

function splitIntoBlocks(rawText: string): string[] {
  // Normalize ###, ##, and standalone # markers into block boundaries
  const normalized = rawText
    .replace(/\r\n/g, "\n")
    .replace(/\s*(###)\s+/g, "\n\n### ")
    .replace(/\s*(##)\s+/g, "\n\n## ")
    .replace(/(^|\n)\s*#\s+/g, "\n\n### ");

  return normalized
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);
}

export default function FormattedDescription({ text }: FormattedDescriptionProps) {
  const blocks = splitIntoBlocks(text);

  return (
    <div className="space-y-4 text-sm leading-7 text-gray-700 sm:text-base">
      {blocks.map((block, index) => {
        if (block.startsWith("### ")) {
          const heading = block.replace(/^###\s+/, "").trim();
          return (
            <h3
              key={index}
              className="pt-2 text-base font-bold text-gray-900 sm:text-lg"
            >
              {renderInlineBold(heading)}
            </h3>
          );
        }

        if (block.startsWith("## ")) {
          const heading = block.replace(/^##\s+/, "").trim();
          return (
            <h2
              key={index}
              className="border-b border-gray-100 pb-2 pt-4 text-xl font-bold text-gray-900"
            >
              {renderInlineBold(heading)}
            </h2>
          );
        }

        return (
          <p key={index} className="whitespace-pre-line leading-7 text-gray-700">
            {renderInlineBold(block)}
          </p>
        );
      })}
    </div>
  );
}