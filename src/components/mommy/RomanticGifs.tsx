
"use client";

import * as React from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { useLove } from "@/context/LoveContext";
import Autoplay from "embla-carousel-autoplay";

const gifs = [
  {
    src: "https://media.tenor.com/2M04d0y35gIAAAAd/hug.gif",
    hint: "love couple"
  },
  {
    src: "https://placehold.co/600x400.png",
    hint: "romantic hug"
  },
  {
    src: "https://placehold.co/600x400.png",
    hint: "kiss cute"
  },
  {
    src: "https://placehold.co/600x400.png",
    hint: "holding hands"
  },
  {
    src: "https://placehold.co/600x400.png",
    hint: "cuddle bed"
  },
];

export function RomanticGifs() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const { addLove } = useLove();
  const viewedOnce = React.useRef<Set<number>>(new Set());

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());

    const handleSelect = () => {
      const selectedIndex = api.selectedScrollSnap();
      setCurrent(selectedIndex);
      if (!viewedOnce.current.has(selectedIndex)) {
        addLove(1); // Add 1 point for each new gif viewed
        viewedOnce.current.add(selectedIndex);
      }
    };
    
    api.on("select", handleSelect);
    // Add initial view
    handleSelect();

    return () => {
      api.off("select", handleSelect);
    };
  }, [api, addLove]);

  return (
    <Card className="bg-card/70 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-3xl md:text-5xl text-center text-primary">Feel It</CardTitle>
        <CardDescription className="text-center font-body text-lg">
          Some things I want you to feel...
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center p-6">
        <Carousel 
            setApi={setApi}
            plugins={[plugin.current]}
            className="w-full max-w-xs sm:max-w-lg md:max-w-2xl"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {gifs.map((gif, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex aspect-video items-center justify-center p-0 overflow-hidden rounded-lg">
                      <Image
                        src={gif.src}
                        alt={`Romantic GIF ${index + 1}`}
                        width={600}
                        height={400}
                        data-ai-hint={gif.hint}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className="py-2 text-center text-sm text-muted-foreground">
          Moment {current + 1} of {gifs.length}
        </div>
      </CardContent>
    </Card>
  );
}
