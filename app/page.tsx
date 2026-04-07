"use client"

import { useState, useEffect } from "react";

export default function Home() {
  const slides = [
    {
      title: "Armazenamento de Código",
      text: "Guarde seus projetos na nuvem e acesse de qualquer lugar.",
      color: "from-blue-500 to-blue-700"
    },
    {
      title: "Trabalho em Equipe",
      text: "Colabore com outros desenvolvedores no mesmo projeto.",
      color: "from-green-500 to-green-700"
    },
    {
      title: "Controle de Versões",
      text: "Acompanhe mudanças e volte para versões antigas facilmente.",
      color: "from-purple-500 to-purple-700"
    }
  ];

  const [index, setIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-300 dark:from-zinc-900 dark:to-black">

      <main className="w-full max-w-4xl px-4 space-y-10">

        {/* HERO */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl font-bold">
            O que é o GitHub?
          </h1>

          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            O GitHub é uma plataforma onde desenvolvedores armazenam, compartilham
            e colaboram em projetos usando o Git, um sistema de controle de versões.
          </p>

          <a
            href="https://github.com"
            target="_blank"
            className="inline-block mt-4 px-6 py-2 bg-black text-white dark:bg-white dark:text-black rounded-lg hover:scale-105 transition"
          >
            Acessar GitHub
          </a>
        </section>

        {/* SLIDER */}
        <div className="relative overflow-hidden rounded-xl shadow-2xl">

          {/* Container que desliza */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <div
                key={i}
                className={`min-w-full h-80 flex flex-col items-center justify-center text-white text-center p-6 bg-gradient-to-r ${slide.color}`}
              >
                <h2 className="text-3xl font-bold">{slide.title}</h2>
                <p className="mt-3 text-lg">{slide.text}</p>
              </div>
            ))}
          </div>

          {/* Botões */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black text-white px-3 py-2 rounded-full"
          >
            ◀
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black text-white px-3 py-2 rounded-full"
          >
            ▶
          </button>
        </div>

        {/* INDICADORES */}
        <div className="flex justify-center gap-3">
          {slides.map((_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full cursor-pointer transition ${
                i === index
                  ? "bg-black dark:bg-white scale-125"
                  : "bg-zinc-400"
              }`}
            />
          ))}
        </div>

      </main>
    </div>
  );
}