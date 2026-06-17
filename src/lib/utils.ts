import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateSequence(length: number, max: number): number[] {
  const seq: number[] = [];
  for (let i = 0; i < length; i++) {
    seq.push(Math.floor(Math.random() * max));
  }
  return seq;
}

export function saveScore(name: string, score: number, level: number) {
  const scores = getScores();
  const newEntry = {
    id: Math.random().toString(36).substr(2, 9),
    name,
    score,
    level,
    date: new Date().toISOString(),
  };
  scores.push(newEntry);
  scores.sort((a, b) => b.score - a.score);
  localStorage.setItem('neuro_scores', JSON.stringify(scores.slice(0, 10)));
}

export function getScores() {
  const data = localStorage.getItem('neuro_scores');
  return data ? JSON.parse(data) : [];
}