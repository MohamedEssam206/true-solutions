import { Fragment } from "react";
import { parseRich } from "@/lib/richText";

interface SplitHeadingProps {
  text: string;
  as?: "h1" | "h2";
  className?: string;
}

/**
 * A heading whose words each sit in their own mask, so they can slide up one by one
 * (animated in ScrollAnimations). A highlighted phrase stays in one mask to keep its gradient.
 */
export function SplitHeading({ text, as: Tag = "h2", className }: SplitHeadingProps) {
  return (
    <Tag className={className} data-split>
      {parseRich(text).map((line, lineIndex) => (
        <Fragment key={lineIndex}>
          {lineIndex > 0 && <br />}
          {line.map((segment, segmentIndex) =>
            segment.highlight ? (
              <Fragment key={segmentIndex}>
                <span className="word-mask">
                  <span>
                    <em>{segment.text}</em>
                  </span>
                </span>{" "}
              </Fragment>
            ) : (
              segment.text
                .split(/\s+/)
                .filter(Boolean)
                .map((word, wordIndex) => (
                  <Fragment key={`${segmentIndex}-${wordIndex}`}>
                    <span className="word-mask">
                      <span>{word}</span>
                    </span>{" "}
                  </Fragment>
                ))
            ),
          )}
        </Fragment>
      ))}
    </Tag>
  );
}
