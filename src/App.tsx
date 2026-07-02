import { useState } from "react";

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789[]{}!><.?/+="';

type Cell = {
  char: string;
  color: string;
};

function App() {
  const wordsArray = [
    "FANTABULOUS",
    "AMAZEBALLLS",
    "SPECTACULAR",
    "ASTONISHING",
  ];
  const COLORS = ["#00E5FF", "#FF3D71", "#7C4DFF", "#00E676"];

  const iterations = 6;
  const speed = 4;

  const initialWord = wordsArray[Math.floor(Math.random() * wordsArray.length)];

  const [letters, setLetters] = useState<Cell[]>(
    initialWord.split("").map((c) => ({
      char: c,
      color: "white",
    })),
  );

  const changeText = async () => {
    let nextWord = initialWord;

    while (nextWord === letters.map((l) => l.char).join("")) {
      nextWord = wordsArray[Math.floor(Math.random() * wordsArray.length)];
    }

    const current = [...letters];

    while (current.length < nextWord.length) {
      current.push({ char: " ", color: "white" });
    }

    for (let i = 0; i < nextWord.length; i++) {
      if (nextWord[i] === " ") {
        current[i] = { char: " ", color: "white" };
        setLetters([...current]);
        continue;
      }

      for (let j = 0; j < iterations; j++) {
        current[i] = {
          char: CHARS[Math.floor(Math.random() * CHARS.length)],
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        };

        setLetters([...current]);

        await new Promise((resolve) => setTimeout(resolve, speed));
      }

      current[i] = {
        char: nextWord[i],
        color: "white",
      };

      setLetters([...current]);
    }

    current.length = nextWord.length;
    setLetters([...current]);
  };

  return (
    <section className="flex h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-8">
        <span className="inline-flex text-5xl font-bold">
          {letters.map((cell, i) => (
            <span
              key={i}
              className="inline-flex min-w-[1.05ch] justify-center text-white"
              style={{ color: cell.color }}
            >
              {cell.char}
            </span>
          ))}
        </span>

        <button
          className="rounded-sm transform transition-transform cursor-pointer active:scale-[0.97] bg-indigo-600 text-white p-3 font-semibold text-black"
          onClick={changeText}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
            <path d="M8 16H3v5" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default App;
