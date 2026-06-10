"use client";

import { useState } from "react";
import type { Flashcard } from "../../app/page";

type FlashcardDeckProps = {
  flashcards: Flashcard[];
};
function CatOnCard() {
  return (
    <div className="pointer-events-none absolute -top-14 right-4 z-20 w-36 h-20" aria-hidden="true">
      <style>{`
        @keyframes tail-swish {
          0%,100% { transform-origin: 10px 4px; transform: rotate(-18deg); }
          50%      { transform-origin: 10px 4px; transform: rotate(22deg); }
        }
        @keyframes blink {
          0%,92%,100% { transform: scaleY(1); }
          95%          { transform: scaleY(0.08); }
        }
        @keyframes ear-twitch {
  0%,85%,100% { transform: rotate(0deg); }
  88%          { transform: rotate(-8deg); }
  92%          { transform: rotate(4deg); }
}
        @keyframes ball-bounce {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-7px); }
        }
        @keyframes body-breathe {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-1.5px); }
        }
        .cat-tail   { animation: tail-swish 1.8s ease-in-out infinite; }
        .cat-blink  { animation: blink 3.5s ease-in-out infinite; }
        .cat-ear-l  { animation: ear-twitch 4s ease-in-out infinite; }
        .cat-ear-r  { animation: ear-twitch 4s ease-in-out infinite 0.2s; }
        .cat-body   { animation: body-breathe 2.4s ease-in-out infinite; }
        .cat-ball   { animation: ball-bounce 0.9s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .cat-tail, .cat-blink, .cat-ear-l, .cat-ear-r, .cat-body, .cat-ball {
            animation: none;
          }
        }
      `}</style>

      <svg viewBox="0 0 144 80" width="144" height="80" xmlns="http://www.w3.org/2000/svg">
        {/* ── Tail (behind body) ── */}
        <g className="cat-tail">
          <path
            d="M 88 58 Q 118 30 122 52 Q 126 66 112 62"
            fill="none" stroke="#c4b5fd" stroke-width="5"
            stroke-linecap="round"
          />
          {/* tail tip */}
          <ellipse cx="111" cy="63" rx="6" ry="4" fill="#ddd6fe" />
        </g>

        {/* ── Body ── */}
        <g className="cat-body">
          {/* body */}
          <ellipse cx="72" cy="60" rx="28" ry="18" fill="#c4b5fd" />
          {/* belly */}
          <ellipse cx="72" cy="63" rx="16" ry="11" fill="#ede9fe" />

          {/* front paws */}
          <ellipse cx="56" cy="75" rx="8" ry="5" fill="#c4b5fd" />
          <ellipse cx="72" cy="77" rx="8" ry="5" fill="#c4b5fd" />
          {/* paw toe lines */}
          <line x1="53" y1="77" x2="53" y2="79" stroke="#a78bfa" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="56" y1="78" x2="56" y2="80" stroke="#a78bfa" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="59" y1="77" x2="59" y2="79" stroke="#a78bfa" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="69" y1="79" x2="69" y2="80" stroke="#a78bfa" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="72" y1="80" x2="72" y2="80" stroke="#a78bfa" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="75" y1="79" x2="75" y2="80" stroke="#a78bfa" stroke-width="1.2" stroke-linecap="round"/>

          {/* ── Head ── */}
          <circle cx="66" cy="40" r="20" fill="#c4b5fd" />

          {/* left ear */}
<g
  className="cat-ear-l"
  style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}
>
  <polygon points="51,26 44,10 62,20" fill="#c4b5fd" />
  <polygon points="52,25 47,14 60,21" fill="#f9a8d4" />
</g>

{/* right ear */}
<g
  className="cat-ear-r"
  style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}
>
  <polygon points="71,22 78,8 84,22" fill="#c4b5fd" />
  <polygon points="73,22 79,12 82,22" fill="#f9a8d4" />
</g>  

          {/* face markings — forehead stripe */}
          <path d="M 64 24 Q 66 20 68 24" fill="none" stroke="#a78bfa" stroke-width="1.5" stroke-linecap="round"/>

          {/* eyes */}
          <g className="cat-blink" style={{transformOrigin:"60px 40px"}}>
            <ellipse cx="60" cy="40" rx="4.5" ry="5" fill="#1e1b4b" />
            <ellipse cx="58.5" cy="38.5" rx="1.5" ry="1.5" fill="white" />
          </g>
          <g className="cat-blink" style={{transformOrigin:"72px 40px"}}>
            <ellipse cx="72" cy="40" rx="4.5" ry="5" fill="#1e1b4b" />
            <ellipse cx="70.5" cy="38.5" rx="1.5" ry="1.5" fill="white" />
          </g>

          {/* nose */}
          <polygon points="66,46 68,46 67,48" fill="#f9a8d4" />

          {/* mouth */}
          <path d="M 64 48 Q 66 51 67 49 Q 68 51 70 48" fill="none" stroke="#a78bfa" stroke-width="1.2" stroke-linecap="round"/>

          {/* whiskers left */}
          <line x1="48" y1="44" x2="62" y2="46" stroke="#ddd6fe" stroke-width="1" stroke-linecap="round"/>
          <line x1="47" y1="47" x2="62" y2="47" stroke="#ddd6fe" stroke-width="1" stroke-linecap="round"/>
          <line x1="48" y1="50" x2="62" y2="48" stroke="#ddd6fe" stroke-width="1" stroke-linecap="round"/>
          {/* whiskers right */}
          <line x1="72" y1="46" x2="86" y2="44" stroke="#ddd6fe" stroke-width="1" stroke-linecap="round"/>
          <line x1="72" y1="47" x2="87" y2="47" stroke="#ddd6fe" stroke-width="1" stroke-linecap="round"/>
          <line x1="72" y1="48" x2="86" y2="50" stroke="#ddd6fe" stroke-width="1" stroke-linecap="round"/>
        </g>

        {/* ── Bouncing ball ── */}
        <g className="cat-ball">
          <circle cx="114" cy="68" r="8" fill="#7c3aed" />
          <ellipse cx="111" cy="65" rx="2.5" ry="1.5" fill="#a78bfa" opacity="0.6"/>
          {/* ball string */}
          <line x1="114" y1="60" x2="110" y2="50" stroke="#a78bfa" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 2"/>
        </g>
      </svg>
    </div>
  );
}

export default function FlashcardDeck({ flashcards }: FlashcardDeckProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [isHintVisible, setIsHintVisible] = useState<boolean>(false);

  const activeCard: Flashcard = flashcards[activeIndex];

  const resetCardState = (): void => {
    setIsFlipped(false);
    setIsHintVisible(false);
  };

  const showPreviousCard = (): void => {
    const previousIndex =
      activeIndex === 0 ? flashcards.length - 1 : activeIndex - 1;

    setActiveIndex(previousIndex);
    resetCardState();
  };

  const showNextCard = (): void => {
    const nextIndex =
      activeIndex === flashcards.length - 1 ? 0 : activeIndex + 1;

    setActiveIndex(nextIndex);
    resetCardState();
  };

  const toggleCard = (): void => {
    setIsFlipped(!isFlipped);
  };

  const showHint = (): void => {
    setIsHintVisible(true);
  };

  return (
    <div className="w-full max-w-2xl">
      <div className="mb-5 flex items-center justify-between gap-4 text-sm text-purple-200">
        <span>
          Картка {activeIndex + 1} з {flashcards.length}
        </span>

        <div className="h-2 w-40 overflow-hidden rounded-full bg-purple-950">
          <div
            className="h-full rounded-full bg-purple-500 transition-all duration-500"
            style={{
              width: `${((activeIndex + 1) / flashcards.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <div className="w-full [perspective:1000px]">
        <button
          type="button"
          onClick={toggleCard}
          className="grid w-full rounded-2xl text-left transition-transform duration-700 [transform-style:preserve-3d] hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-purple-500/40"
          style={{
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          <div className="[grid-area:1/1] relative flex min-h-[20rem] flex-col justify-between rounded-2xl border border-purple-800/70 bg-black/80 p-7 pt-12 shadow-2xl shadow-purple-950/60 backdrop-blur-xl [backface-visibility:hidden]">
            <CatOnCard />

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-purple-400">
                Термін
              </p>

              <h2 className="mt-6 break-words text-4xl font-bold tracking-tight text-white">
                {activeCard.term}
              </h2>
            </div>

            <p className="mt-8 text-sm text-purple-200">
              Натисни, щоб побачити опис
            </p>
          </div>

          <div className="[grid-area:1/1] flex min-h-[20rem] flex-col justify-between rounded-2xl border border-purple-500/60 bg-purple-950/90 p-7 shadow-2xl shadow-purple-950/80 backdrop-blur-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-purple-300">
                Опис
              </p>

              <p className="mt-6 whitespace-pre-line break-words text-xl font-semibold leading-relaxed text-white sm:text-2xl">
                {activeCard.description}
              </p>
            </div>

            <p className="mt-8 text-sm text-purple-200">
              Натисни, щоб повернути термін
            </p>
          </div>
        </button>
      </div>

      <div className="mt-5 min-h-16">
        {isHintVisible ? (
          <div className="rounded-xl border border-purple-500/40 bg-purple-950/70 px-4 py-3 text-sm text-purple-100 transition-all duration-300">
            <span className="font-semibold text-purple-300">Підказка:</span>{" "}
            {activeCard.hint}
          </div>
        ) : (
          <button
            type="button"
            onClick={showHint}
            className="rounded-xl border border-purple-800 bg-black/60 px-4 py-3 text-sm font-semibold text-purple-100 transition hover:-translate-y-0.5 hover:border-purple-500 hover:bg-purple-950"
          >
            Показати підказку
          </button>
        )}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={showPreviousCard}
          className="rounded-xl border border-purple-800 bg-black px-5 py-3 font-semibold text-purple-100 transition hover:-translate-y-0.5 hover:bg-purple-950"
        >
          Назад
        </button>

        <button
          type="button"
          onClick={showNextCard}
          className="rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white shadow-lg shadow-purple-950/50 transition hover:-translate-y-0.5 hover:bg-purple-500"
        >
          Далі
        </button>
      </div>
    </div>
  );
}