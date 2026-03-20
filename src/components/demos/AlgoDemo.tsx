"use client"

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Play, RotateCcw } from 'lucide-react';

export const AlgoDemo = () => {
  const [array, setArray] = useState<number[]>([]);
  const [isSorting, setIsSorting] = useState(false);
  const [activeIndices, setActiveIndices] = useState<number[]>([]);

  const resetArray = () => {
    const newArray = Array.from({ length: 15 }, () => Math.floor(Math.random() * 100) + 10);
    setArray(newArray);
    setActiveIndices([]);
  };

  useEffect(() => {
    resetArray();
  }, []);

  const bubbleSort = async () => {
    setIsSorting(true);
    const arr = [...array];
    const n = arr.length;

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setActiveIndices([j, j + 1]);
        await new Promise(resolve => setTimeout(resolve, 100));
        
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
        }
      }
    }
    setActiveIndices([]);
    setIsSorting(false);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-8">
      <div className="flex-1 w-full flex items-end justify-center gap-1 px-4">
        {array.map((value, idx) => (
          <div 
            key={idx}
            className={`w-full transition-all duration-200 rounded-t-sm ${activeIndices.includes(idx) ? 'bg-primary' : 'bg-primary/30'}`}
            style={{ height: `${value}%` }}
          />
        ))}
      </div>
      
      <div className="flex gap-4 mt-8">
        <Button onClick={bubbleSort} disabled={isSorting} className="rounded-full">
          <Play size={16} className="mr-2" /> Start Sort
        </Button>
        <Button variant="outline" onClick={resetArray} disabled={isSorting} className="rounded-full">
          <RotateCcw size={16} className="mr-2" /> Reset
        </Button>
      </div>
    </div>
  );
};
