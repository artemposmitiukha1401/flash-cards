"use client";

import { useState } from "react";
import type { Flashcard } from "../../app/page";

type FlashcardDeckProps = {
  flashcards: Flashcard[];
};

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