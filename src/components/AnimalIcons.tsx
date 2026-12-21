import React from 'react';

export interface AnimalIconProps {
  word: string;
  x: number;
  y: number;
  size?: number;
  stroke: string;
  accent: string;
  fill?: string;
}

type AnimalGlyphKey =
  | 'lion'
  | 'elephant'
  | 'giraffe'
  | 'zebra'
  | 'tiger'
  | 'monkey'
  | 'hippo'
  | 'rhino'
  | 'cheetah'
  | 'gorilla'
  | 'chicken'
  | 'horse'
  | 'sheep'
  | 'cow'
  | 'pig'
  | 'duck'
  | 'goat'
  | 'donkey'
  | 'rabbit'
  | 'turkey'
  | 'dolphin'
  | 'octopus'
  | 'whale'
  | 'shark'
  | 'turtle'
  | 'crab'
  | 'seahorse'
  | 'starfish'
  | 'seal'
  | 'penguin'
  | 'squirrel'
  | 'bear'
  | 'deer'
  | 'fox'
  | 'owl'
  | 'raccoon'
  | 'hedgehog'
  | 'wolf'
  | 'beaver'
  | 'otter'
  | 'dog'
  | 'cat'
  | 'hamster'
  | 'parrot'
  | 'fish'
  | 'bird'
  | 'lizard'
  | 'ferret'
  | 'paw';

const ALIAS_MAP: Record<string, AnimalGlyphKey> = {
  LION: 'lion',
  LIONS: 'lion',
  ELEPHANT: 'elephant',
  ELEPHANTS: 'elephant',
  GIRAFFE: 'giraffe',
  GIRAFFES: 'giraffe',
  ZEBRA: 'zebra',
  ZEBRAS: 'zebra',
  TIGER: 'tiger',
  TIGERS: 'tiger',
  MONKEY: 'monkey',
  MONKEYS: 'monkey',
  CHIMP: 'monkey',
  APE: 'gorilla',
  HIPPO: 'hippo',
  HIPPOPOTAMUS: 'hippo',
  RHINO: 'rhino',
  RHINOCEROS: 'rhino',
  CHEETAH: 'cheetah',
  LEOPARD: 'cheetah',
  JAGUAR: 'cheetah',
  GORILLA: 'gorilla',
  CHICKEN: 'chicken',
  HEN: 'chicken',
  ROOSTER: 'chicken',
  CHICK: 'chicken',
  HORSE: 'horse',
  PONY: 'horse',
  FOAL: 'horse',
  SHEEP: 'sheep',
  LAMB: 'sheep',
  RAM: 'sheep',
  COW: 'cow',
  BULL: 'cow',
  CALF: 'cow',
  PIG: 'pig',
  PIGLET: 'pig',
  HOG: 'pig',
  DUCK: 'duck',
  DUCKLING: 'duck',
  GOOSE: 'duck',
  SWAN: 'duck',
  GOAT: 'goat',
  DONKEY: 'donkey',
  MULE: 'donkey',
  RABBIT: 'rabbit',
  BUNNY: 'rabbit',
  HARE: 'rabbit',
  TURKEY: 'turkey',
  DOLPHIN: 'dolphin',
  OCTOPUS: 'octopus',
  SQUID: 'octopus',
  WHALE: 'whale',
  ORCA: 'whale',
  SHARK: 'shark',
  TURTLE: 'turtle',
  TORTOISE: 'turtle',
  CRAB: 'crab',
  LOBSTER: 'crab',
  SEAHORSE: 'seahorse',
  STARFISH: 'starfish',
  SEASTAR: 'starfish',
  SEAL: 'seal',
  WALRUS: 'seal',
  PENGUIN: 'penguin',
  SQUIRREL: 'squirrel',
  CHIPMUNK: 'squirrel',
  BEAR: 'bear',
  PANDA: 'bear',
  KOALA: 'bear',
  DEER: 'deer',
  MOOSE: 'deer',
  ELK: 'deer',
  REINDEER: 'deer',
  FOX: 'fox',
  OWL: 'owl',
  RACCOON: 'raccoon',
  HEDGEHOG: 'hedgehog',
  PORCUPINE: 'hedgehog',
  WOLF: 'wolf',
  COYOTE: 'wolf',
  BEAVER: 'beaver',
  OTTER: 'otter',
  DOG: 'dog',
  PUPPY: 'dog',
  HOUND: 'dog',
  CAT: 'cat',
  KITTEN: 'cat',
  KITTY: 'cat',
  HAMSTER: 'hamster',
  MOUSE: 'hamster',
  GERBIL: 'hamster',
  GUINEA: 'hamster',
  PARROT: 'parrot',
  MACAW: 'parrot',
  TOUCAN: 'parrot',
  FISH: 'fish',
  GOLDFISH: 'fish',
  CLOWNFISH: 'fish',
  SALMON: 'fish',
  BIRD: 'bird',
  CANARY: 'bird',
  ROBIN: 'bird',
  EAGLE: 'bird',
  SPARROW: 'bird',
  LIZARD: 'lizard',
  GECKO: 'lizard',
  IGUANA: 'lizard',
  CHAMELEON: 'lizard',
  FERRET: 'ferret',
  WEASEL: 'ferret',
};

export function resolveAnimalGlyphKey(word: string): AnimalGlyphKey {
  const clean = word.toUpperCase().replace(/[^A-Z]/g, '');
  return ALIAS_MAP[clean] ?? 'paw';
}

function renderGlyphPrimitives(
  key: AnimalGlyphKey,
  stroke: string,
  accent: string,
  fill: string
) {
  const sw = 1.45;
  switch (key) {
    case 'lion':
      return (
        <>
          <circle cx={12} cy={12} r={8.6} fill={accent} fillOpacity={0.22} stroke={stroke} strokeWidth={sw} strokeDasharray="3.2 1.8" />
          <circle cx={7.2} cy={6.8} r={2} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <circle cx={16.8} cy={6.8} r={2} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <circle cx={12} cy={12.5} r={5.4} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={10.2} cy={11.5} r={0.85} fill={stroke} />
          <circle cx={13.8} cy={11.5} r={0.85} fill={stroke} />
          <polygon points="12,14.8 10.6,13.2 13.4,13.2" fill={accent} stroke={stroke} strokeWidth={0.9} />
          <path d="M10.4 16 Q12 17.2 13.6 16" fill="none" stroke={stroke} strokeWidth={1.1} strokeLinecap="round" />
        </>
      );
    case 'elephant':
      return (
        <>
          <ellipse cx={5.6} cy={11.5} rx={3.6} ry={5.4} fill={accent} fillOpacity={0.2} stroke={stroke} strokeWidth={sw} />
          <ellipse cx={18.4} cy={11.5} rx={3.6} ry={5.4} fill={accent} fillOpacity={0.2} stroke={stroke} strokeWidth={sw} />
          <circle cx={12} cy={10.5} r={5.6} fill={fill} stroke={stroke} strokeWidth={sw} />
          <path d="M10.6 13.5 L10.6 18.8 Q10.6 20.6 12.6 20.6 Q14.2 20.6 14.2 19.2" fill="none" stroke={stroke} strokeWidth={1.8} strokeLinecap="round" />
          <circle cx={10} cy={10} r={0.85} fill={stroke} />
          <circle cx={14} cy={10} r={0.85} fill={stroke} />
          <path d="M8.4 14 L7 16.4 M15.6 14 L17 16.4" fill="none" stroke={stroke} strokeWidth={1.2} strokeLinecap="round" />
        </>
      );
    case 'giraffe':
      return (
        <>
          <line x1={9.8} y1={3.6} x2={10.4} y2={7.2} stroke={stroke} strokeWidth={1.3} strokeLinecap="round" />
          <line x1={14.2} y1={3.6} x2={13.6} y2={7.2} stroke={stroke} strokeWidth={1.3} strokeLinecap="round" />
          <circle cx={9.6} cy={3.3} r={1.1} fill={accent} stroke={stroke} strokeWidth={1} />
          <circle cx={14.4} cy={3.3} r={1.1} fill={accent} stroke={stroke} strokeWidth={1} />
          <ellipse cx={6.4} cy={8.6} rx={2.4} ry={1.2} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <ellipse cx={17.6} cy={8.6} rx={2.4} ry={1.2} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <path d="M8.4 8.2 Q12 6 15.6 8.2 L14.8 18.6 Q12 20.6 9.2 18.6 Z" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <circle cx={10.3} cy={11.5} r={0.85} fill={stroke} />
          <circle cx={13.7} cy={11.5} r={0.85} fill={stroke} />
          <circle cx={12} cy={9.4} r={1} fill={accent} />
          <circle cx={10.6} cy={16.8} r={0.7} fill={stroke} />
          <circle cx={13.4} cy={16.8} r={0.7} fill={stroke} />
        </>
      );
    case 'zebra':
      return (
        <>
          <polygon points="7.5,8.4 6.5,4.2 10,6.8" fill={fill} stroke={stroke} strokeWidth={1.25} strokeLinejoin="round" />
          <polygon points="16.5,8.4 17.5,4.2 14,6.8" fill={fill} stroke={stroke} strokeWidth={1.25} strokeLinejoin="round" />
          <path d="M7.6 8.2 Q12 6.2 16.4 8.2 L15.4 18.6 Q12 20.6 8.6 18.6 Z" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <line x1={8.2} y1={10.2} x2={10.6} y2={11} stroke={stroke} strokeWidth={1.25} />
          <line x1={15.8} y1={10.2} x2={13.4} y2={11} stroke={stroke} strokeWidth={1.25} />
          <line x1={8.4} y1={13.4} x2={10.5} y2={13.8} stroke={stroke} strokeWidth={1.25} />
          <line x1={15.6} y1={13.4} x2={13.5} y2={13.8} stroke={stroke} strokeWidth={1.25} />
          <circle cx={10.2} cy={12} r={0.8} fill={stroke} />
          <circle cx={13.8} cy={12} r={0.8} fill={stroke} />
          <ellipse cx={12} cy={17.2} rx={3} ry={2.1} fill={accent} fillOpacity={0.22} stroke={stroke} strokeWidth={1.1} />
        </>
      );
    case 'tiger':
      return (
        <>
          <circle cx={6.8} cy={7.2} r={2.2} fill={accent} fillOpacity={0.24} stroke={stroke} strokeWidth={1.25} />
          <circle cx={17.2} cy={7.2} r={2.2} fill={accent} fillOpacity={0.24} stroke={stroke} strokeWidth={1.25} />
          <circle cx={12} cy={12.8} r={6.6} fill={fill} stroke={stroke} strokeWidth={sw} />
          <line x1={12} y1={6.6} x2={12} y2={9.4} stroke={stroke} strokeWidth={1.3} strokeLinecap="round" />
          <line x1={9.8} y1={7.2} x2={10.4} y2={9.2} stroke={stroke} strokeWidth={1.2} strokeLinecap="round" />
          <line x1={14.2} y1={7.2} x2={13.6} y2={9.2} stroke={stroke} strokeWidth={1.2} strokeLinecap="round" />
          <line x1={5.8} y1={12.5} x2={8.1} y2={12.8} stroke={stroke} strokeWidth={1.2} strokeLinecap="round" />
          <line x1={18.2} y1={12.5} x2={15.9} y2={12.8} stroke={stroke} strokeWidth={1.2} strokeLinecap="round" />
          <circle cx={9.8} cy={11.8} r={0.85} fill={stroke} />
          <circle cx={14.2} cy={11.8} r={0.85} fill={stroke} />
          <polygon points="12,15.2 10.6,13.6 13.4,13.6" fill={accent} stroke={stroke} strokeWidth={0.9} />
        </>
      );
    case 'monkey':
      return (
        <>
          <circle cx={5.2} cy={12} r={2.5} fill={accent} fillOpacity={0.22} stroke={stroke} strokeWidth={1.3} />
          <circle cx={18.8} cy={12} r={2.5} fill={accent} fillOpacity={0.22} stroke={stroke} strokeWidth={1.3} />
          <circle cx={12} cy={12} r={6.4} fill={fill} stroke={stroke} strokeWidth={sw} />
          <ellipse cx={12} cy={14.8} rx={4.5} ry={3.2} fill={accent} fillOpacity={0.18} stroke={stroke} strokeWidth={1.1} />
          <circle cx={9.8} cy={10.4} r={0.9} fill={stroke} />
          <circle cx={14.2} cy={10.4} r={0.9} fill={stroke} />
          <path d="M9.8 15.2 Q12 17 14.2 15.2" fill="none" stroke={stroke} strokeWidth={1.2} strokeLinecap="round" />
        </>
      );
    case 'hippo':
      return (
        <>
          <circle cx={7.6} cy={6.8} r={1.8} fill={fill} stroke={stroke} strokeWidth={1.25} />
          <circle cx={16.4} cy={6.8} r={1.8} fill={fill} stroke={stroke} strokeWidth={1.25} />
          <ellipse cx={12} cy={11.2} rx={5.8} ry={4.6} fill={fill} stroke={stroke} strokeWidth={sw} />
          <rect x={4.8} y={12.4} width={14.4} height={7.2} rx={3.6} fill={accent} fillOpacity={0.2} stroke={stroke} strokeWidth={sw} />
          <circle cx={9.8} cy={10} r={0.85} fill={stroke} />
          <circle cx={14.2} cy={10} r={0.85} fill={stroke} />
          <circle cx={9.2} cy={15.6} r={1} fill={stroke} />
          <circle cx={14.8} cy={15.6} r={1} fill={stroke} />
        </>
      );
    case 'rhino':
      return (
        <>
          <path d="M5 16.5 L5 11.4 Q5 7.6 10.6 7.6 L16.2 8.2 Q19.2 9.4 19.2 13.4 L18.4 16.8 Z" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="17.8,11.6 21.4,6.4 19.6,13.2" fill={accent} fillOpacity={0.35} stroke={stroke} strokeWidth={1.3} strokeLinejoin="round" />
          <polygon points="8.6,7.8 9.6,4.6 11.4,7.6" fill={fill} stroke={stroke} strokeWidth={1.2} strokeLinejoin="round" />
          <circle cx={14} cy={11.2} r={0.9} fill={stroke} />
        </>
      );
    case 'cheetah':
      return (
        <>
          <circle cx={7} cy={7.4} r={2} fill={fill} stroke={stroke} strokeWidth={1.25} />
          <circle cx={17} cy={7.4} r={2} fill={fill} stroke={stroke} strokeWidth={1.25} />
          <circle cx={12} cy={12.8} r={6.3} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={9.6} cy={11.6} r={0.85} fill={stroke} />
          <circle cx={14.4} cy={11.6} r={0.85} fill={stroke} />
          <path d="M9.6 12.8 L9.2 15.8 M14.4 12.8 L14.8 15.8" fill="none" stroke={stroke} strokeWidth={1.1} strokeLinecap="round" />
          <circle cx={12} cy={8.6} r={0.7} fill={accent} />
          <circle cx={8.2} cy={9.4} r={0.7} fill={accent} />
          <circle cx={15.8} cy={9.4} r={0.7} fill={accent} />
          <polygon points="12,15.4 10.8,14 13.2,14" fill={stroke} />
        </>
      );
    case 'gorilla':
      return (
        <>
          <circle cx={5.8} cy={12.4} r={1.8} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <circle cx={18.2} cy={12.4} r={1.8} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <path d="M6.6 10.2 Q12 4.6 17.4 10.2 L17.8 16.2 Q12 20.6 6.2 16.2 Z" fill={accent} fillOpacity={0.22} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <line x1={8.4} y1={10.6} x2={15.6} y2={10.6} stroke={stroke} strokeWidth={1.5} strokeLinecap="round" />
          <circle cx={9.8} cy={12} r={0.8} fill={stroke} />
          <circle cx={14.2} cy={12} r={0.8} fill={stroke} />
          <ellipse cx={12} cy={15.2} rx={3.2} ry={2.1} fill={fill} stroke={stroke} strokeWidth={1.1} />
          <circle cx={11} cy={14.8} r={0.65} fill={stroke} />
          <circle cx={13} cy={14.8} r={0.65} fill={stroke} />
        </>
      );
    case 'chicken':
      return (
        <>
          <path d="M9.5 6.8 Q10 4 11.8 5.4 Q13 3.8 14.4 5.8 Q15.6 5.2 15.4 7.4" fill={accent} fillOpacity={0.35} stroke={stroke} strokeWidth={1.2} strokeLinejoin="round" />
          <circle cx={11.8} cy={12.6} r={5.8} fill={fill} stroke={stroke} strokeWidth={sw} />
          <polygon points="17.2,11.6 21,13 17.2,14.4" fill={accent} stroke={stroke} strokeWidth={1.1} strokeLinejoin="round" />
          <circle cx={13.4} cy={11.4} r={0.9} fill={stroke} />
          <path d="M16 15.2 Q16.8 17.2 15.2 17.6" fill="none" stroke={accent} strokeWidth={1.3} strokeLinecap="round" />
        </>
      );
    case 'horse':
      return (
        <>
          <polygon points="8.6,8 7.6,4 11,6.8" fill={fill} stroke={stroke} strokeWidth={1.25} strokeLinejoin="round" />
          <polygon points="15.4,8 16.4,4 13,6.8" fill={fill} stroke={stroke} strokeWidth={1.25} strokeLinejoin="round" />
          <path d="M8.2 8.2 Q12 6.2 15.8 8.2 L15 18.6 Q12 20.6 9 18.6 Z" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <path d="M11 6.8 L12 10.6 L13 6.8" fill={accent} fillOpacity={0.3} stroke={stroke} strokeWidth={1} />
          <circle cx={10.2} cy={11.6} r={0.85} fill={stroke} />
          <circle cx={13.8} cy={11.6} r={0.85} fill={stroke} />
          <circle cx={10.6} cy={17} r={0.7} fill={stroke} />
          <circle cx={13.4} cy={17} r={0.7} fill={stroke} />
        </>
      );
    case 'donkey':
      return (
        <>
          <ellipse cx={8.2} cy={6.2} rx={1.6} ry={3.8} transform="rotate(-14 8.2 6.2)" fill={fill} stroke={stroke} strokeWidth={1.25} />
          <ellipse cx={15.8} cy={6.2} rx={1.6} ry={3.8} transform="rotate(14 15.8 6.2)" fill={fill} stroke={stroke} strokeWidth={1.25} />
          <path d="M8.4 9.2 Q12 7.6 15.6 9.2 L14.8 18.8 Q12 20.6 9.2 18.8 Z" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <circle cx={10.3} cy={12.4} r={0.85} fill={stroke} />
          <circle cx={13.7} cy={12.4} r={0.85} fill={stroke} />
          <ellipse cx={12} cy={17.2} rx={2.9} ry={2} fill={accent} fillOpacity={0.2} stroke={stroke} strokeWidth={1.1} />
        </>
      );
    case 'sheep':
      return (
        <>
          <circle cx={12} cy={7} r={3.2} fill={fill} stroke={stroke} strokeWidth={1.25} />
          <circle cx={7.6} cy={9.4} r={3} fill={fill} stroke={stroke} strokeWidth={1.25} />
          <circle cx={16.4} cy={9.4} r={3} fill={fill} stroke={stroke} strokeWidth={1.25} />
          <circle cx={8.4} cy={14.6} r={3} fill={fill} stroke={stroke} strokeWidth={1.25} />
          <circle cx={15.6} cy={14.6} r={3} fill={fill} stroke={stroke} strokeWidth={1.25} />
          <ellipse cx={12} cy={13.4} rx={4.2} ry={4.8} fill={accent} fillOpacity={0.18} stroke={stroke} strokeWidth={sw} />
          <circle cx={10.4} cy={12.4} r={0.8} fill={stroke} />
          <circle cx={13.6} cy={12.4} r={0.8} fill={stroke} />
          <path d="M11 15.4 L12 16.2 L13 15.4" fill="none" stroke={stroke} strokeWidth={1.1} strokeLinecap="round" />
        </>
      );
    case 'cow':
      return (
        <>
          <path d="M8.2 7.2 Q6.6 4.4 9.2 4.6" fill="none" stroke={stroke} strokeWidth={1.4} strokeLinecap="round" />
          <path d="M15.8 7.2 Q17.4 4.4 14.8 4.6" fill="none" stroke={stroke} strokeWidth={1.4} strokeLinecap="round" />
          <ellipse cx={5.4} cy={9.8} rx={2.4} ry={1.3} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <ellipse cx={18.6} cy={9.8} rx={2.4} ry={1.3} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <rect x={7.2} y={7.2} width={9.6} height={11.4} rx={4} fill={fill} stroke={stroke} strokeWidth={sw} />
          <ellipse cx={12} cy={16.2} rx={5.2} ry={3.2} fill={accent} fillOpacity={0.22} stroke={stroke} strokeWidth={sw} />
          <circle cx={9.8} cy={11} r={0.85} fill={stroke} />
          <circle cx={14.2} cy={11} r={0.85} fill={stroke} />
          <circle cx={10.2} cy={16} r={0.75} fill={stroke} />
          <circle cx={13.8} cy={16} r={0.75} fill={stroke} />
        </>
      );
    case 'pig':
      return (
        <>
          <polygon points="7,9.2 5.4,5.2 9.8,7" fill={accent} fillOpacity={0.25} stroke={stroke} strokeWidth={1.25} strokeLinejoin="round" />
          <polygon points="17,9.2 18.6,5.2 14.2,7" fill={accent} fillOpacity={0.25} stroke={stroke} strokeWidth={1.25} strokeLinejoin="round" />
          <circle cx={12} cy={13} r={6.4} fill={fill} stroke={stroke} strokeWidth={sw} />
          <ellipse cx={12} cy={14.8} rx={3.3} ry={2.3} fill={accent} fillOpacity={0.26} stroke={stroke} strokeWidth={1.2} />
          <circle cx={9.6} cy={11} r={0.85} fill={stroke} />
          <circle cx={14.4} cy={11} r={0.85} fill={stroke} />
          <circle cx={10.9} cy={14.8} r={0.7} fill={stroke} />
          <circle cx={13.1} cy={14.8} r={0.7} fill={stroke} />
        </>
      );
    case 'duck':
      return (
        <>
          <circle cx={11} cy={11.8} r={5.8} fill={fill} stroke={stroke} strokeWidth={sw} />
          <path d="M16 11.4 L21 12.2 Q21.4 14.6 16.4 15 Z" fill={accent} fillOpacity={0.38} stroke={stroke} strokeWidth={1.25} strokeLinejoin="round" />
          <circle cx={13} cy={10.4} r={0.9} fill={stroke} />
          <path d="M7.6 15.8 Q11 18.2 15.2 16.6" fill="none" stroke={stroke} strokeWidth={1.1} strokeLinecap="round" />
        </>
      );
    case 'goat':
      return (
        <>
          <path d="M9.6 7.4 Q8 3.6 10.6 3.6" fill="none" stroke={stroke} strokeWidth={1.4} strokeLinecap="round" />
          <path d="M14.4 7.4 Q16 3.6 13.4 3.6" fill="none" stroke={stroke} strokeWidth={1.4} strokeLinecap="round" />
          <polygon points="7.6,9 16.4,9 14.2,17.8 12,19.2 9.8,17.8" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="10.8,18.6 12,21.4 13.2,18.6" fill={accent} fillOpacity={0.3} stroke={stroke} strokeWidth={1.1} strokeLinejoin="round" />
          <circle cx={10.2} cy={11.8} r={0.85} fill={stroke} />
          <circle cx={13.8} cy={11.8} r={0.85} fill={stroke} />
        </>
      );
    case 'rabbit':
      return (
        <>
          <ellipse cx={9.2} cy={6.4} rx={1.9} ry={4.6} fill={fill} stroke={stroke} strokeWidth={1.3} />
          <ellipse cx={14.8} cy={6.4} rx={1.9} ry={4.6} fill={fill} stroke={stroke} strokeWidth={1.3} />
          <circle cx={12} cy={14.8} r={5.4} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={10} cy={13.8} r={0.85} fill={stroke} />
          <circle cx={14} cy={13.8} r={0.85} fill={stroke} />
          <polygon points="12,16.6 11,15.4 13,15.4" fill={accent} stroke={stroke} strokeWidth={0.8} />
        </>
      );
    case 'turkey':
      return (
        <>
          <path d="M4.2 14.5 A7.8 7.8 0 0 1 19.8 14.5" fill={accent} fillOpacity={0.22} stroke={stroke} strokeWidth={1.35} />
          <line x1={12} y1={6.8} x2={12} y2={11} stroke={stroke} strokeWidth={1} />
          <line x1={8.2} y1={7.8} x2={10.2} y2={11.2} stroke={stroke} strokeWidth={1} />
          <line x1={15.8} y1={7.8} x2={13.8} y2={11.2} stroke={stroke} strokeWidth={1} />
          <circle cx={12} cy={14.8} r={4.6} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={10.5} cy={13.8} r={0.8} fill={stroke} />
          <circle cx={13.5} cy={13.8} r={0.8} fill={stroke} />
          <polygon points="12,17.2 10.9,15.3 13.1,15.3" fill={accent} stroke={stroke} strokeWidth={0.9} />
        </>
      );
    case 'dolphin':
      return (
        <>
          <path d="M4 15.8 Q6.4 7.4 15.2 8.2 Q18.4 8.6 20.6 11.4 L18.2 12.6 Q13.8 11.6 10.4 15.8 L6.4 18.2 Z" fill={accent} fillOpacity={0.22} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="10.4,8.6 12.2,5.4 13.4,8.4" fill={fill} stroke={stroke} strokeWidth={1.2} strokeLinejoin="round" />
          <circle cx={16} cy={10.4} r={0.8} fill={stroke} />
        </>
      );
    case 'octopus':
      return (
        <>
          <circle cx={12} cy={9.6} r={5.4} fill={accent} fillOpacity={0.22} stroke={stroke} strokeWidth={sw} />
          <circle cx={10} cy={9.8} r={0.9} fill={stroke} />
          <circle cx={14} cy={9.8} r={0.9} fill={stroke} />
          <path d="M7.8 14.2 Q6 17.8 4.6 18.8 M10.2 14.8 Q9.6 18.4 8.2 19.6 M13.8 14.8 Q14.4 18.4 15.8 19.6 M16.2 14.2 Q18 17.8 19.4 18.8" fill="none" stroke={stroke} strokeWidth={1.45} strokeLinecap="round" />
        </>
      );
    case 'whale':
      return (
        <>
          <path d="M4.2 14.2 Q4.4 8.4 11.4 8.4 Q16.6 8.4 17.4 13.4 L20.4 10.6 L20 15.6 L16.8 15.6 Q14.6 18 9.2 18 Q4.2 18 4.2 14.2 Z" fill={accent} fillOpacity={0.22} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <circle cx={8.2} cy={13} r={0.85} fill={stroke} />
          <path d="M10.4 7.2 Q9.6 4.6 8 4.8 M10.4 7.2 Q11.4 4.6 13 4.8" fill="none" stroke={accent} strokeWidth={1.2} strokeLinecap="round" />
        </>
      );
    case 'shark':
      return (
        <>
          <path d="M3.6 14.2 L6.4 12.6 Q10.6 8.8 19.6 12.6 Q16.6 16.4 9.6 16 L6.4 14.8 L3.6 16.8 Z" fill={accent} fillOpacity={0.2} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="10.4,10.2 12.4,5.4 14.2,10.2" fill={fill} stroke={stroke} strokeWidth={1.25} strokeLinejoin="round" />
          <circle cx={16.2} cy={12} r={0.8} fill={stroke} />
        </>
      );
    case 'turtle':
      return (
        <>
          <path d="M5.4 14.4 A6.6 6.2 0 0 1 18.6 14.4 Z" fill={accent} fillOpacity={0.24} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <line x1={12} y1={8.4} x2={12} y2={14.4} stroke={stroke} strokeWidth={1} />
          <line x1={8.2} y1={11.4} x2={15.8} y2={11.4} stroke={stroke} strokeWidth={1} />
          <circle cx={19.8} cy={12.8} r={2} fill={fill} stroke={stroke} strokeWidth={1.25} />
          <circle cx={20.3} cy={12.4} r={0.55} fill={stroke} />
          <line x1={7.8} y1={14.6} x2={6.8} y2={17.8} stroke={stroke} strokeWidth={1.6} strokeLinecap="round" />
          <line x1={16.2} y1={14.6} x2={17.2} y2={17.8} stroke={stroke} strokeWidth={1.6} strokeLinecap="round" />
        </>
      );
    case 'crab':
      return (
        <>
          <ellipse cx={12} cy={14.6} rx={6} ry={4.2} fill={accent} fillOpacity={0.25} stroke={stroke} strokeWidth={sw} />
          <path d="M7.6 11.4 Q5 8.4 6.8 6.2 L8.4 8.2" fill="none" stroke={stroke} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.4 11.4 Q19 8.4 17.2 6.2 L15.6 8.2" fill="none" stroke={stroke} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={10} cy={13.8} r={0.8} fill={stroke} />
          <circle cx={14} cy={13.8} r={0.8} fill={stroke} />
          <line x1={6.2} y1={16.2} x2={3.8} y2={18.2} stroke={stroke} strokeWidth={1.3} strokeLinecap="round" />
          <line x1={17.8} y1={16.2} x2={20.2} y2={18.2} stroke={stroke} strokeWidth={1.3} strokeLinecap="round" />
        </>
      );
    case 'seahorse':
      return (
        <>
          <path d="M14.2 5.2 Q9.4 5 9.8 9.2 Q10.2 12.6 14 14.2 Q16.2 15.6 14.2 18.4 Q12.4 20.2 10.6 18.8 Q9.6 17.8 11 16.8" fill="none" stroke={stroke} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={14} y1={7.2} x2={18.4} y2={7.8} stroke={stroke} strokeWidth={1.5} strokeLinecap="round" />
          <circle cx={12.8} cy={7.2} r={0.75} fill={accent} />
        </>
      );
    case 'starfish':
      return (
        <>
          <polygon
            points="12,3.4 14.4,9.2 20.6,9.8 15.8,13.8 17.3,20 12,16.6 6.7,20 8.2,13.8 3.4,9.8 9.6,9.2"
            fill={accent}
            fillOpacity={0.25}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <circle cx={12} cy={12} r={1} fill={stroke} />
        </>
      );
    case 'seal':
      return (
        <>
          <path d="M6.4 17.2 Q6.4 8 12.4 8 Q17.6 8 17.6 14.8 L19.8 17.6 L4.6 17.6 Z" fill={accent} fillOpacity={0.2} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <circle cx={10.2} cy={11.4} r={0.85} fill={stroke} />
          <circle cx={14.2} cy={11.4} r={0.85} fill={stroke} />
          <circle cx={12.2} cy={13.2} r={0.9} fill={stroke} />
          <line x1={7.2} y1={13.8} x2={9.8} y2={13.6} stroke={stroke} strokeWidth={1} strokeLinecap="round" />
          <line x1={17.2} y1={13.8} x2={14.6} y2={13.6} stroke={stroke} strokeWidth={1} strokeLinecap="round" />
        </>
      );
    case 'penguin':
      return (
        <>
          <ellipse cx={12} cy={12.6} rx={5.8} ry={7.4} fill={stroke} fillOpacity={0.14} stroke={stroke} strokeWidth={sw} />
          <ellipse cx={12} cy={14.2} rx={3.6} ry={4.8} fill={fill} stroke={stroke} strokeWidth={1} />
          <circle cx={10} cy={9.6} r={0.85} fill={stroke} />
          <circle cx={14} cy={9.6} r={0.85} fill={stroke} />
          <polygon points="12,12.8 10.6,10.8 13.4,10.8" fill={accent} stroke={stroke} strokeWidth={0.9} />
        </>
      );
    case 'squirrel':
      return (
        <>
          <path d="M14.4 17.8 Q20.4 16.4 19.6 9.8 Q19 5.6 15.2 6.6 Q13.4 7.2 14 9.6" fill={accent} fillOpacity={0.24} stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
          <circle cx={9.4} cy={11.2} r={4} fill={fill} stroke={stroke} strokeWidth={sw} />
          <polygon points="7.4,8 7.8,5.2 10.2,7.4" fill={fill} stroke={stroke} strokeWidth={1.1} strokeLinejoin="round" />
          <circle cx={8.2} cy={10.8} r={0.8} fill={stroke} />
          <path d="M6.4 15 Q9.4 18.4 14 17.8" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
        </>
      );
    case 'bear':
      return (
        <>
          <circle cx={6.8} cy={7.2} r={2.3} fill={accent} fillOpacity={0.25} stroke={stroke} strokeWidth={1.3} />
          <circle cx={17.2} cy={7.2} r={2.3} fill={accent} fillOpacity={0.25} stroke={stroke} strokeWidth={1.3} />
          <circle cx={12} cy={12.8} r={6.3} fill={fill} stroke={stroke} strokeWidth={sw} />
          <ellipse cx={12} cy={14.8} rx={2.8} ry={2.1} fill={accent} fillOpacity={0.18} stroke={stroke} strokeWidth={1} />
          <circle cx={9.8} cy={11.4} r={0.85} fill={stroke} />
          <circle cx={14.2} cy={11.4} r={0.85} fill={stroke} />
          <ellipse cx={12} cy={14.2} rx={1.1} ry={0.8} fill={stroke} />
        </>
      );
    case 'deer':
      return (
        <>
          <path d="M9.6 8.2 L7.6 4.2 M8.4 5.8 L6.2 5.4 M14.4 8.2 L16.4 4.2 M15.6 5.8 L17.8 5.4" fill="none" stroke={stroke} strokeWidth={1.3} strokeLinecap="round" />
          <path d="M8.4 9 Q12 7.4 15.6 9 L14 18.2 Q12 19.8 10 18.2 Z" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <circle cx={10.2} cy={12.4} r={0.85} fill={stroke} />
          <circle cx={13.8} cy={12.4} r={0.85} fill={stroke} />
          <circle cx={12} cy={16.8} r={1} fill={stroke} />
        </>
      );
    case 'fox':
      return (
        <>
          <polygon points="6.4,10.6 6,4.8 10.6,8.2" fill={accent} fillOpacity={0.3} stroke={stroke} strokeWidth={1.3} strokeLinejoin="round" />
          <polygon points="17.6,10.6 18,4.8 13.4,8.2" fill={accent} fillOpacity={0.3} stroke={stroke} strokeWidth={1.3} strokeLinejoin="round" />
          <polygon points="5.4,11.2 12,8.4 18.6,11.2 12,19.4" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <circle cx={9.8} cy={12.6} r={0.85} fill={stroke} />
          <circle cx={14.2} cy={12.6} r={0.85} fill={stroke} />
          <circle cx={12} cy={18.2} r={1.1} fill={stroke} />
        </>
      );
    case 'owl':
      return (
        <>
          <polygon points="6.6,8.4 6.2,5.2 9.4,7" fill={accent} fillOpacity={0.28} stroke={stroke} strokeWidth={1.2} strokeLinejoin="round" />
          <polygon points="17.4,8.4 17.8,5.2 14.6,7" fill={accent} fillOpacity={0.28} stroke={stroke} strokeWidth={1.2} strokeLinejoin="round" />
          <ellipse cx={12} cy={13} rx={6.4} ry={6.2} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={9.4} cy={11.8} r={2.3} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <circle cx={14.6} cy={11.8} r={2.3} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <circle cx={9.4} cy={11.8} r={0.85} fill={stroke} />
          <circle cx={14.6} cy={11.8} r={0.85} fill={stroke} />
          <polygon points="12,15.6 10.8,13.6 13.2,13.6" fill={accent} stroke={stroke} strokeWidth={0.9} />
        </>
      );
    case 'raccoon':
      return (
        <>
          <polygon points="6.8,9.2 6.4,5.4 10.2,7.6" fill={fill} stroke={stroke} strokeWidth={1.25} strokeLinejoin="round" />
          <polygon points="17.2,9.2 17.6,5.4 13.8,7.6" fill={fill} stroke={stroke} strokeWidth={1.25} strokeLinejoin="round" />
          <ellipse cx={12} cy={13.2} rx={6.8} ry={5.6} fill={fill} stroke={stroke} strokeWidth={sw} />
          <ellipse cx={9.2} cy={12.4} rx={2.2} ry={1.4} fill={stroke} fillOpacity={0.25} />
          <ellipse cx={14.8} cy={12.4} rx={2.2} ry={1.4} fill={stroke} fillOpacity={0.25} />
          <circle cx={9.4} cy={12.4} r={0.8} fill={stroke} />
          <circle cx={14.6} cy={12.4} r={0.8} fill={stroke} />
          <circle cx={12} cy={16} r={1} fill={stroke} />
        </>
      );
    case 'hedgehog':
      return (
        <>
          <path d="M4.2 15.4 L5.4 11.4 L7.6 12.2 L8.8 8.4 L11.4 9.8 L13.4 7.4 L15.4 10 L18.2 10.6 L19.8 14.8 Z" fill={accent} fillOpacity={0.24} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <circle cx={16.2} cy={13} r={0.8} fill={stroke} />
          <circle cx={19.6} cy={14.6} r={0.85} fill={stroke} />
        </>
      );
    case 'wolf':
      return (
        <>
          <polygon points="7,9.6 6.4,4.4 10.8,7.8" fill={fill} stroke={stroke} strokeWidth={1.3} strokeLinejoin="round" />
          <polygon points="17,9.6 17.6,4.4 13.2,7.8" fill={fill} stroke={stroke} strokeWidth={1.3} strokeLinejoin="round" />
          <polygon points="6,11.6 12,7.8 18,11.6 15.2,17.2 12,19.6 8.8,17.2" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <circle cx={9.8} cy={12.4} r={0.85} fill={stroke} />
          <circle cx={14.2} cy={12.4} r={0.85} fill={stroke} />
          <polygon points="12,17.8 10.8,16.2 13.2,16.2" fill={stroke} />
        </>
      );
    case 'beaver':
      return (
        <>
          <circle cx={7.2} cy={8.2} r={1.8} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <circle cx={16.8} cy={8.2} r={1.8} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <ellipse cx={12} cy={13} rx={6.4} ry={5.4} fill={fill} stroke={stroke} strokeWidth={sw} />
          <rect x={10.2} y={16.8} width={1.7} height={2.8} fill={fill} stroke={stroke} strokeWidth={1} />
          <rect x={12.1} y={16.8} width={1.7} height={2.8} fill={fill} stroke={stroke} strokeWidth={1} />
          <circle cx={9.8} cy={11.8} r={0.85} fill={stroke} />
          <circle cx={14.2} cy={11.8} r={0.85} fill={stroke} />
          <ellipse cx={12} cy={14.2} rx={1.4} ry={1} fill={accent} stroke={stroke} strokeWidth={0.9} />
        </>
      );
    case 'otter':
      return (
        <>
          <circle cx={6.4} cy={9.8} r={1.6} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <circle cx={17.6} cy={9.8} r={1.6} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <ellipse cx={12} cy={12.6} rx={6} ry={5} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={9.8} cy={11.4} r={0.85} fill={stroke} />
          <circle cx={14.2} cy={11.4} r={0.85} fill={stroke} />
          <polygon points="12,14.6 10.8,13.4 13.2,13.4" fill={stroke} />
          <line x1={6.6} y1={14.2} x2={9.4} y2={14.4} stroke={stroke} strokeWidth={1} strokeLinecap="round" />
          <line x1={17.4} y1={14.2} x2={14.6} y2={14.4} stroke={stroke} strokeWidth={1} strokeLinecap="round" />
        </>
      );
    case 'dog':
      return (
        <>
          <ellipse cx={5.8} cy={12.4} rx={2.2} ry={4.6} transform="rotate(14 5.8 12.4)" fill={accent} fillOpacity={0.26} stroke={stroke} strokeWidth={1.3} />
          <ellipse cx={18.2} cy={12.4} rx={2.2} ry={4.6} transform="rotate(-14 18.2 12.4)" fill={accent} fillOpacity={0.26} stroke={stroke} strokeWidth={1.3} />
          <circle cx={12} cy={12.4} r={5.6} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={10} cy={11.2} r={0.85} fill={stroke} />
          <circle cx={14} cy={11.2} r={0.85} fill={stroke} />
          <ellipse cx={12} cy={13.8} rx={1.3} ry={0.95} fill={stroke} />
          <path d="M10.4 15.6 Q12 17 13.6 15.6" fill="none" stroke={stroke} strokeWidth={1.1} strokeLinecap="round" />
        </>
      );
    case 'cat':
      return (
        <>
          <polygon points="6.8,10.2 6.4,5.2 10.6,8" fill={fill} stroke={stroke} strokeWidth={1.3} strokeLinejoin="round" />
          <polygon points="17.2,10.2 17.6,5.2 13.4,8" fill={fill} stroke={stroke} strokeWidth={1.3} strokeLinejoin="round" />
          <circle cx={12} cy={13.2} r={5.8} fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={9.8} cy={12.2} r={0.85} fill={stroke} />
          <circle cx={14.2} cy={12.2} r={0.85} fill={stroke} />
          <polygon points="12,15 11,13.8 13,13.8" fill={accent} stroke={stroke} strokeWidth={0.8} />
          <line x1={4.6} y1={13.6} x2={8.2} y2={14} stroke={stroke} strokeWidth={1} strokeLinecap="round" />
          <line x1={19.4} y1={13.6} x2={15.8} y2={14} stroke={stroke} strokeWidth={1} strokeLinecap="round" />
        </>
      );
    case 'hamster':
      return (
        <>
          <circle cx={7.4} cy={7.6} r={1.8} fill={accent} fillOpacity={0.24} stroke={stroke} strokeWidth={1.2} />
          <circle cx={16.6} cy={7.6} r={1.8} fill={accent} fillOpacity={0.24} stroke={stroke} strokeWidth={1.2} />
          <path d="M6.4 11.4 Q6.4 7.6 12 7.6 Q17.6 7.6 17.6 11.4 Q19 14.8 16.4 17.4 Q12 19.2 7.6 17.4 Q5 14.8 6.4 11.4 Z" fill={fill} stroke={stroke} strokeWidth={sw} />
          <circle cx={9.8} cy={11.8} r={0.85} fill={stroke} />
          <circle cx={14.2} cy={11.8} r={0.85} fill={stroke} />
          <circle cx={12} cy={14} r={0.9} fill={accent} />
        </>
      );
    case 'parrot':
      return (
        <>
          <path d="M9.8 6.6 Q11 4 13.4 5.2" fill="none" stroke={accent} strokeWidth={1.5} strokeLinecap="round" />
          <circle cx={11.2} cy={12.2} r={5.6} fill={fill} stroke={stroke} strokeWidth={sw} />
          <path d="M16.2 10.6 Q20.4 10.8 19.4 15.8 L16.2 14.2 Z" fill={accent} fillOpacity={0.34} stroke={stroke} strokeWidth={1.3} strokeLinejoin="round" />
          <circle cx={12.8} cy={11} r={1} fill={stroke} />
        </>
      );
    case 'fish':
      return (
        <>
          <path d="M7.6 12 Q11.4 6.6 19.2 12 Q11.4 17.4 7.6 12 Z" fill={accent} fillOpacity={0.24} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="7.8,12 3.8,8.6 4.6,12 3.8,15.4" fill={fill} stroke={stroke} strokeWidth={1.25} strokeLinejoin="round" />
          <circle cx={15.2} cy={11.4} r={0.85} fill={stroke} />
        </>
      );
    case 'bird':
      return (
        <>
          <path d="M5.6 15.4 Q6.4 8.2 13.2 8.2 Q16.8 8.2 17.2 12.6 Q16.8 17.2 10.4 17.2 Z" fill={accent} fillOpacity={0.24} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <polygon points="17.2,10.6 20.6,11.6 17.2,12.8" fill={accent} stroke={stroke} strokeWidth={1.1} strokeLinejoin="round" />
          <circle cx={14.4} cy={10.8} r={0.85} fill={stroke} />
          <path d="M9.6 13.4 Q12.6 12.4 14 14.8" fill="none" stroke={stroke} strokeWidth={1.2} strokeLinecap="round" />
        </>
      );
    case 'lizard':
      return (
        <>
          <path d="M5.4 17.6 Q8.6 16.4 11.4 13.2 Q13.8 10.2 17.2 8.4" fill="none" stroke={stroke} strokeWidth={2.2} strokeLinecap="round" />
          <ellipse cx={17.4} cy={8.2} rx={2.2} ry={1.5} transform="rotate(-32 17.4 8.2)" fill={accent} fillOpacity={0.32} stroke={stroke} strokeWidth={1.2} />
          <line x1={12.8} y1={11.8} x2={11} y2={9.2} stroke={stroke} strokeWidth={1.3} strokeLinecap="round" />
          <line x1={13.2} y1={12.4} x2={15.8} y2={14.4} stroke={stroke} strokeWidth={1.3} strokeLinecap="round" />
          <line x1={9.4} y1={15.2} x2={7.4} y2={13.2} stroke={stroke} strokeWidth={1.3} strokeLinecap="round" />
          <line x1={9.8} y1={15.8} x2={11.6} y2={18.2} stroke={stroke} strokeWidth={1.3} strokeLinecap="round" />
        </>
      );
    case 'ferret':
      return (
        <>
          <circle cx={7.2} cy={8.8} r={1.7} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <circle cx={16.8} cy={8.8} r={1.7} fill={fill} stroke={stroke} strokeWidth={1.2} />
          <path d="M7.2 10.4 Q12 7.2 16.8 10.4 L15.2 17.4 Q12 19.4 8.8 17.4 Z" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
          <rect x={8.2} y={11.2} width={7.6} height={2.4} rx={1.2} fill={accent} fillOpacity={0.28} />
          <circle cx={10} cy={12.4} r={0.8} fill={stroke} />
          <circle cx={14} cy={12.4} r={0.8} fill={stroke} />
          <circle cx={12} cy={16.2} r={0.95} fill={stroke} />
        </>
      );
    case 'paw':
    default:
      return (
        <>
          <circle cx={7.2} cy={9.6} r={1.7} fill={accent} fillOpacity={0.28} stroke={stroke} strokeWidth={1.25} />
          <circle cx={10.4} cy={7.2} r={1.7} fill={accent} fillOpacity={0.28} stroke={stroke} strokeWidth={1.25} />
          <circle cx={13.6} cy={7.2} r={1.7} fill={accent} fillOpacity={0.28} stroke={stroke} strokeWidth={1.25} />
          <circle cx={16.8} cy={9.6} r={1.7} fill={accent} fillOpacity={0.28} stroke={stroke} strokeWidth={1.25} />
          <path d="M8.4 15.8 Q8.4 12.2 12 12.2 Q15.6 12.2 15.6 15.8 Q15.6 18.2 12 17.6 Q8.4 18.2 8.4 15.8 Z" fill={accent} fillOpacity={0.28} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
        </>
      );
  }
}

export function AnimalIcon({
  word,
  x,
  y,
  size = 16,
  stroke,
  accent,
  fill = '#FFFFFF',
}: AnimalIconProps) {
  const glyphKey = resolveAnimalGlyphKey(word);
  const scale = size / 24;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {renderGlyphPrimitives(glyphKey, stroke, accent, fill)}
    </g>
  );
}
