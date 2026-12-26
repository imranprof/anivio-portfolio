"use client"

import type React from "react"

import { useState } from "react"
import { cn } from "@/lib/utils"


type ServiceProps = {
  id: number;
  title: string;
  icon: React.ReactNode; // JSX element
  services: string[];
  description: string;
};

export function ServiceCard({ id, title, icon, services, description }: ServiceProps) {
  // const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div className="flip-card relative h-full w-full cursor-pointer perspective-1000 max-w-[400px] max-h-[540px] max-lg:h-auto max-lg:max-h-none md:max-lg:last:col-span-2 lg:max-[1439.98px]:h-[clamp(400px,calc(100vh-220px),540px)]">
      <div
        className={cn(
          "flip-card-inner relative w-full h-full transition-transform duration-700 transform-style-preserve-3d max-[1439.98px]:transition-none max-lg:h-auto"
        )}
      >
        {/* Front Face */}
        <div className="absolute inset-0 w-full h-full backface-hidden max-lg:hidden">
          <div className={cn("w-full h-full text-stone-100 rounded-lg shadow-lg p-8 lg:max-[1439.98px]:p-5",
            id === 1 && "bg-purple-200", id === 2 && "bg-orange-100",
            id === 3 && "bg-blue-200"
          )}>
            <div className="h-full flex flex-col text-black justify-between">
              <div className="flex items-center justify-between mb-8 lg:max-[1439.98px]:mb-4">
                <h2 className="text-xl font-semibold text-foreground">{title}</h2>
                <div className="w-8 h-8">{icon}</div>
              </div>

              <div className="flex items-center justify-center">
                <div className="w-[108px] h-[108px]">{icon}</div>
              </div>

              <div className="flex items-center justify-between mt-8 rotate-180 lg:max-[1439.98px]:mt-4">
                <span className="text-xl font-semibold text-foreground">{title}</span>
                <div className="w-8 h-8">{icon}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Back Face */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 max-lg:relative max-lg:h-auto max-lg:![transform:none] max-lg:![rotate:none]">
          <div className="w-full h-full bg-stone-50 rounded-lg p-8 border border-stone-200 shadow-sm lg:max-[1439.98px]:p-5">
            <div className="h-full flex flex-col">
              <div className="flex items-center justify-between mb-8 lg:max-[1439.98px]:mb-4">
                <h2 className="text-xl font-semibold text-foreground">{title}</h2>
                <div className="w-8 h-8">{icon}</div>
              </div>

              <div className="flex-1 space-y-4 lg:max-[1439.98px]:space-y-2">
                {services.map((item, idx) => (
                  <div key={idx} className="bg-stone-200 rounded-lg p-4 text-center font-medium text-foreground lg:max-[1439.98px]:p-2">
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mt-8 rotate-180 max-lg:hidden lg:max-[1439.98px]:mt-4">
                <span className="text-xl font-semibold text-foreground">{title}</span>
                <div className="w-8 h-8">{icon}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
