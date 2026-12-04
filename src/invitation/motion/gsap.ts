'use client';
// Único lugar donde se registran los plugins de GSAP.
// Todas las escenas importan desde aquí, nunca directamente de 'gsap'.
// (GSAP y todos sus plugins son gratuitos, incluso para uso comercial, desde la v3.13.)
// Registra solo lo que se usa: cada plugin suma peso a la invitación.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export { gsap, ScrollTrigger, SplitText, useGSAP };
