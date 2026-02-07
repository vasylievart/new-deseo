import React from 'react';
import Hero from "@/components/Hero";
import MiddleTop from "@/components/MiddleTop";
import Middle from "@/components/Middle";
import MiddleBottom from "@/components/MiddleBottom";
import FadeIn from "@/hooks/useFadeIn";


export default function Home() {

  return (
    <div>
        <Hero/>
        <FadeIn y={100} stagger={0.1} trigger={true} scrub={false} markers={false} duration={5}>
            <MiddleTop/>
            <Middle/>
            <MiddleBottom/>
        </FadeIn>
    </div>
  );
}
