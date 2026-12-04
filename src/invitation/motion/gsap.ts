'use client';
// Único lugar donde se registran los plugins de GSAP.
// Todas las escenas importan desde aquí, nunca directamente de 'gsap'.
// (GSAP y todos sus plugins son gratuitos, incluso para uso comercial, desde la v3.13.)
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP);

export { gsap, ScrollTrigger, SplitText, useGSAP };
