
"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const images = [
  { src: "https://placehold.co/600x400.png", alt: "A cozy, romantic dinner setting for two.", hint: "romantic dinner" },
  { src: "https://placehold.co/400x600.png", alt: "A couple holding hands while walking on a beach at sunset.", hint: "couple beach" },
  { src: "https://placehold.co/600x400.png", alt: "A close-up of intertwined hands with wedding rings.", hint: "holding hands" },
  { src: "https://placehold.co/600x400.png", alt: "A couple laughing together in a park.", hint: "couple laughing" },
  { src: "https://placehold.co/400x600.png", alt: "A silhouette of a couple kissing against a city skyline.", hint: "couple kissing" },
  { src: "https://placehold.co/600x400.png", alt: "A bouquet of red roses on a rustic wooden table.", hint: "red roses" },
];

export function PhotoGallery() {
  return (
    <Card className="bg-card/70 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-3xl md:text-5xl text-center text-primary">Our Moments</CardTitle>
      </CardHeader>
      <CardContent>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                    <div className="overflow-hidden rounded-lg">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={600}
                        height={400}
                        className="aspect-[3/4] h-auto w-auto object-cover transition-transform duration-300 hover:scale-105"
                        data-ai-hint={image.hint}
                      />
                    </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </CardContent>
    </Card>
  );
}
