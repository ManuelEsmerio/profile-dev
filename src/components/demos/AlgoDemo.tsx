"use client"

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Play, RotateCcw, Code2, LayoutPanelLeft } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

type Algorithm = 'bubble' | 'selection' | 'insertion';

const ALGO_CODE = {
  bubble: `async function bubbleSort(arr) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        swap(arr, j, j + 1);
      }
    }
  }
}`,
  selection: `async function selectionSort(arr) {
  for (let i = 0; i < n; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[min]) min = j;
    }
    if (min !== i) swap(arr, i, min);
  }
}`,
  insertion: `async function insertionSort(arr) {
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}`
};

export const AlgoDemo = () => {
  const [array, setArray] = useState<number[]>([]);
  const [isSorting, setIsSorting] = useState(false);
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const [pivotIndex, setPivotIndex] = useState<number | null>(null);
  const [algorithm, setAlgorithm] = useState<Algorithm>('bubble');
  const [view, setView] = useState<'visual' | 'code'>('visual');
  
  const sortingRef = useRef(false);

  const resetArray = () => {
    if (sortingRef.current) return;
    const newArray = Array.from({ length: 12 }, () => Math.floor(Math.random() * 90) + 10);
    setArray(newArray);
    setActiveIndices([]);
    setPivotIndex(null);
  };

  useEffect(() => {
    resetArray();
  }, []);

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const runBubbleSort = async () => {
    const arr = [...array];
    const n = arr.length;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (!sortingRef.current) return;
        setActiveIndices([j, j + 1]);
        await sleep(150);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
        }
      }
    }
  };

  const runSelectionSort = async () => {
    const arr = [...array];
    const n = arr.length;
    for (let i = 0; i < n; i++) {
      let minIdx = i;
      setPivotIndex(i);
      for (let j = i + 1; j < n; j++) {
        if (!sortingRef.current) return;
        setActiveIndices([j]);
        await sleep(150);
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        setArray([...arr]);
      }
    }
  };

  const runInsertionSort = async () => {
    const arr = [...array];
    const n = arr.length;
    for (let i = 1; i < n; i++) {
      let key = arr[i];
      let j = i - 1;
      setPivotIndex(i);
      while (j >= 0 && arr[j] > key) {
        if (!sortingRef.current) return;
        setActiveIndices([j, j + 1]);
        arr[j + 1] = arr[j];
        setArray([...arr]);
        await sleep(150);
        j = j - 1;
      }
      arr[j + 1] = key;
      setArray([...arr]);
    }
  };

  const handleStart = async () => {
    setIsSorting(true);
    sortingRef.current = true;
    
    if (algorithm === 'bubble') await runBubbleSort();
    else if (algorithm === 'selection') await runSelectionSort();
    else if (algorithm === 'insertion') await runInsertionSort();
    
    setIsSorting(false);
    sortingRef.current = false;
    setActiveIndices([]);
    setPivotIndex(null);
  };

  const handleStop = () => {
    sortingRef.current = false;
    setIsSorting(false);
    setActiveIndices([]);
    setPivotIndex(null);
  };

  return (
    <div className="w-full h-full flex flex-col p-6 bg-background/50">
      <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <Select 
            value={algorithm} 
            onValueChange={(v) => setAlgorithm(v as Algorithm)}
            disabled={isSorting}
          >
            <SelectTrigger className="w-[180px] bg-white/5 border-white/10 rounded-full">
              <SelectValue placeholder="Algorithm" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bubble">Bubble Sort</SelectItem>
              <SelectItem value="selection">Selection Sort</SelectItem>
              <SelectItem value="insertion">Insertion Sort</SelectItem>
            </SelectContent>
          </Select>

          <Tabs value={view} onValueChange={(v) => setView(v as 'visual' | 'code')} className="w-auto">
            <TabsList className="bg-white/5 border border-white/10 rounded-full h-10 p-1">
              <TabsTrigger value="visual" className="rounded-full data-[state=active]:bg-primary"><LayoutPanelLeft size={14} className="mr-2" /> Visual</TabsTrigger>
              <TabsTrigger value="code" className="rounded-full data-[state=active]:bg-primary"><Code2 size={14} className="mr-2" /> Code</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="flex gap-2">
          {!isSorting ? (
            <Button onClick={handleStart} className="rounded-full px-6 bg-primary hover:scale-105 transition-transform">
              <Play size={16} className="mr-2" /> Run
            </Button>
          ) : (
            <Button onClick={handleStop} variant="destructive" className="rounded-full px-6 animate-pulse">
              Stop
            </Button>
          )}
          <Button variant="outline" onClick={resetArray} disabled={isSorting} className="rounded-full border-white/10">
            <RotateCcw size={16} />
          </Button>
        </div>
      </div>

      <div className="flex-1 min-h-[300px] glass-card rounded-2xl p-8 relative overflow-hidden border-white/5">
        {view === 'visual' ? (
          <div className="w-full h-full flex items-end justify-center gap-2">
            {array.map((value, idx) => (
              <div 
                key={idx}
                className={cn(
                  "w-full transition-all duration-200 rounded-t-lg relative group",
                  activeIndices.includes(idx) ? 'bg-primary shadow-[0_0_20px_rgba(var(--primary),0.5)]' : 
                  pivotIndex === idx ? 'bg-accent' : 'bg-primary/20'
                )}
                style={{ height: `${value}%` }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold text-primary">
                  {value}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full h-full font-mono text-sm overflow-auto">
            <pre className="p-4 rounded-xl bg-black/40 border border-white/5 text-muted-foreground leading-relaxed">
              <code>{ALGO_CODE[algorithm]}</code>
            </pre>
            <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-xl text-xs">
              <p className="text-primary font-bold mb-1 uppercase tracking-wider">How it works:</p>
              <p className="text-muted-foreground">
                {algorithm === 'bubble' && "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order."}
                {algorithm === 'selection' && "Divides the input list into a sorted and an unsorted sublist, repeatedly finds the minimum element from the unsorted sublist."}
                {algorithm === 'insertion' && "Builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms."}
              </p>
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-4 flex justify-between text-[10px] uppercase tracking-widest font-bold text-muted-foreground/50">
        <span>Complexity: {algorithm === 'bubble' ? 'O(n²)' : algorithm === 'selection' ? 'O(n²)' : 'O(n²)'}</span>
        <span>Array Size: {array.length}</span>
      </div>
    </div>
  );
};
