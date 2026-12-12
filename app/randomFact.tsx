"use client";

import { useEffect, useState } from "react";
import { facts } from "./funFacts";

export default function RandomFact() {
  const [fact, setFact] = useState(facts[0]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setFact(facts[Math.floor(Math.random() * facts.length)]);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return <>{fact}</>;
}
