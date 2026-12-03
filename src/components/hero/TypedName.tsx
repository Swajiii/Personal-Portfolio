import type { CSSProperties } from "react";

const START_MS = 300;
const STEP_MS = 110;

export default function TypedName({ text }: { text: string }) {
  const words = text.split(" ");
  const lastIndex = text.length - 1;

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => {
          const offset = words.slice(0, wordIndex).join(" ").length + (wordIndex > 0 ? 1 : 0);

          return (
            <span key={offset}>
              {wordIndex > 0 && " "}
              <span className="inline-block whitespace-nowrap">
                {Array.from(word, (letter, letterIndex) => {
                  const index = offset + letterIndex;

                  return (
                    <span
                      key={index}
                      className={index === lastIndex ? "typed-letter typed-letter-last" : "typed-letter"}
                      style={
                        {
                          "--delay": `${START_MS + index * STEP_MS}ms`,
                          "--step": `${word.length - 1 === letterIndex ? STEP_MS * 2 : STEP_MS}ms`,
                        } as CSSProperties
                      }
                    >
                      {letter}
                    </span>
                  );
                })}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}
