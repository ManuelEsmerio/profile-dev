"use client"

import React, { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Copy, Check } from 'lucide-react';

export const GlassmorphismDemo = () => {
  const [blur, setBlur] = useState([10]);
  const [opacity, setOpacity] = useState([0.2]);
  const [copied, setCopied] = useState(false);

  const css = `background: rgba(255, 255, 255, ${opacity[0]});
backdrop-filter: blur(${blur[0]}px);
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 16px;`;

  const handleCopy = () => {
    navigator.clipboard.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full h-full grid md:grid-cols-2 gap-8 p-8 items-center">
      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex justify-between">
            <Label>Blur Intensity</Label>
            <span className="text-xs font-mono">{blur[0]}px</span>
          </div>
          <Slider value={blur} onValueChange={setBlur} max={25} step={1} />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between">
            <Label>Transparency</Label>
            <span className="text-xs font-mono">{opacity[0]}</span>
          </div>
          <Slider value={opacity} onValueChange={setOpacity} max={1} step={0.05} />
        </div>

        <div 
          className="p-4 bg-black/50 rounded-lg border border-white/10 relative group cursor-pointer"
          onClick={handleCopy}
        >
          <pre className="text-[10px] text-muted-foreground overflow-x-hidden font-mono">
            {css}
          </pre>
          <div className="absolute top-2 right-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </div>
        </div>
      </div>

      <div className="relative aspect-square flex items-center justify-center rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent opacity-50" />
        <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-yellow-400 rounded-full blur-xl animate-float" />
        
        <div 
          className="w-48 h-48 z-10 flex flex-col items-center justify-center text-center p-4"
          style={{
            background: `rgba(255, 255, 255, ${opacity[0]})`,
            backdropFilter: `blur(${blur[0]}px)`,
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px'
          }}
        >
          <span className="text-xl font-bold">Preview Card</span>
          <span className="text-xs opacity-70">Interactive glass effect</span>
        </div>
      </div>
    </div>
  );
};
