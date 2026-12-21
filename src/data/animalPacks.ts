export type AnimalCategoryId =
  | 'safari'
  | 'farm'
  | 'ocean'
  | 'woodland'
  | 'pets';

export interface AnimalWordEntry {
  id: string;
  word: string;
  clue: string;
}

export interface AnimalCategoryPack {
  id: AnimalCategoryId;
  label: string;
  defaultTitle: string;
  defaultInstructions: string;
  entries: AnimalWordEntry[];
}

export const ANIMAL_PACKS: AnimalCategoryPack[] = [
  {
    id: 'safari',
    label: 'Safari & Wild',
    defaultTitle: 'Safari Animal Crossword',
    defaultInstructions: 'Use the animal clues below to fill in each word across and down.',
    entries: [
      { id: 'saf-1', word: 'ELEPHANT', clue: 'Huge gray mammal with a long trunk and tusks' },
      { id: 'saf-2', word: 'GIRAFFE', clue: 'Tallest land animal with a spotted neck' },
      { id: 'saf-3', word: 'LION', clue: 'Big cat with a golden mane called king of beasts' },
      { id: 'saf-4', word: 'ZEBRA', clue: 'Wild African horse with black and white stripes' },
      { id: 'saf-5', word: 'TIGER', clue: 'Large orange jungle cat with bold dark stripes' },
      { id: 'saf-6', word: 'MONKEY', clue: 'Playful climber that swings from tree branches' },
      { id: 'saf-7', word: 'HIPPO', clue: 'Heavy river animal that loves muddy water' },
      { id: 'saf-8', word: 'RHINO', clue: 'Thick-skinned giant with a horn on its nose' },
      { id: 'saf-9', word: 'CHEETAH', clue: 'Fastest land runner covered in dark spots' },
      { id: 'saf-10', word: 'GORILLA', clue: 'Gentle forest ape known for its great strength' },
    ],
  },
  {
    id: 'farm',
    label: 'Farm Friends',
    defaultTitle: 'Farm Friends Crossword',
    defaultInstructions: 'Read each barnyard clue carefully and write the animal name in the grid.',
    entries: [
      { id: 'frm-1', word: 'CHICKEN', clue: 'Feathered farm bird that lays eggs in a coop' },
      { id: 'frm-2', word: 'HORSE', clue: 'Fast four-legged animal people can saddle and ride' },
      { id: 'frm-3', word: 'SHEEP', clue: 'Fluffy meadow animal raised for its warm wool' },
      { id: 'frm-4', word: 'COW', clue: 'Spotted barn animal that gives us fresh milk' },
      { id: 'frm-5', word: 'PIG', clue: 'Pink farm animal with a curly tail and flat snout' },
      { id: 'frm-6', word: 'DUCK', clue: 'Web-footed pond bird that likes to quack' },
      { id: 'frm-7', word: 'GOAT', clue: 'Bearded hill climber known for chewing grass' },
      { id: 'frm-8', word: 'DONKEY', clue: 'Sturdy long-eared helper that says hee-haw' },
      { id: 'frm-9', word: 'RABBIT', clue: 'Soft hopping animal with long ears and cotton tail' },
      { id: 'frm-10', word: 'TURKEY', clue: 'Large gobbling farm bird with a fan of tail feathers' },
    ],
  },
  {
    id: 'ocean',
    label: 'Ocean Life',
    defaultTitle: 'Ocean Animals Crossword',
    defaultInstructions: 'Solve the sea-creature clues to complete every row and column.',
    entries: [
      { id: 'ocn-1', word: 'DOLPHIN', clue: 'Smart ocean mammal that leaps above the waves' },
      { id: 'ocn-2', word: 'OCTOPUS', clue: 'Clever sea creature with eight curling arms' },
      { id: 'ocn-3', word: 'WHALE', clue: 'Giant ocean swimmer that spouts water from above' },
      { id: 'ocn-4', word: 'SHARK', clue: 'Swift ocean predator with rows of sharp teeth' },
      { id: 'ocn-5', word: 'TURTLE', clue: 'Peaceful sea reptile with a hard protective shell' },
      { id: 'ocn-6', word: 'CRAB', clue: 'Sideways-walking beach animal with two pincers' },
      { id: 'ocn-7', word: 'SEAHORSE', clue: 'Tiny upright fish with a curled tail and snout' },
      { id: 'ocn-8', word: 'STARFISH', clue: 'Five-armed sea animal that clings to tidepool rocks' },
      { id: 'ocn-9', word: 'SEAL', clue: 'Whiskered flipper swimmer that barks on rocky shores' },
      { id: 'ocn-10', word: 'PENGUIN', clue: 'Black-and-white seabird that slides on icy snow' },
    ],
  },
  {
    id: 'woodland',
    label: 'Woodland Forest',
    defaultTitle: 'Woodland Animals Crossword',
    defaultInstructions: 'Use the forest clues below to spell out each woodland creature.',
    entries: [
      { id: 'wdl-1', word: 'SQUIRREL', clue: 'Bushy-tailed climber that hides acorns for winter' },
      { id: 'wdl-2', word: 'BEAR', clue: 'Furry forest omnivore that sleeps through winter' },
      { id: 'wdl-3', word: 'DEER', clue: 'Graceful woodland runner with branching antlers' },
      { id: 'wdl-4', word: 'FOX', clue: 'Clever red forest canine with a white-tipped tail' },
      { id: 'wdl-5', word: 'OWL', clue: 'Nighttime forest bird that hoots from high branches' },
      { id: 'wdl-6', word: 'RACCOON', clue: 'Nighttime forager with a black mask and ringed tail' },
      { id: 'wdl-7', word: 'HEDGEHOG', clue: 'Small garden animal covered in protective spines' },
      { id: 'wdl-8', word: 'WOLF', clue: 'Wild pack animal that howls beneath the moon' },
      { id: 'wdl-9', word: 'BEAVER', clue: 'Flat-tailed river builder that makes wooden dams' },
      { id: 'wdl-10', word: 'OTTER', clue: 'Playful river swimmer that floats on its back' },
    ],
  },
  {
    id: 'pets',
    label: 'Pets & Backyard',
    defaultTitle: 'Friendly Pets Crossword',
    defaultInstructions: 'Match each clue to the right household pet and write it in the squares.',
    entries: [
      { id: 'pet-1', word: 'PUPPY', clue: 'Playful young dog that loves chasing a ball' },
      { id: 'pet-2', word: 'KITTEN', clue: 'Tiny purring cat that bats at yarn' },
      { id: 'pet-3', word: 'HAMSTER', clue: 'Small furry pet that runs on a spinning wheel' },
      { id: 'pet-4', word: 'PARROT', clue: 'Colorful tropical pet bird that mimics words' },
      { id: 'pet-5', word: 'GOLDFISH', clue: 'Bright orange swimmer living in a glass tank' },
      { id: 'pet-6', word: 'BUNNY', clue: 'Gentle fluffy house pet that nibbles leafy greens' },
      { id: 'pet-7', word: 'TORTOISE', clue: 'Slow-moving land reptile carrying a domed shell' },
      { id: 'pet-8', word: 'FERRET', clue: 'Curious long-bodied pet that loves cozy tunnels' },
      { id: 'pet-9', word: 'CANARY', clue: 'Cheerful yellow songbird kept in a sunny cage' },
      { id: 'pet-10', word: 'LIZARD', clue: 'Scaly sun-loving pet that basks on warm rocks' },
    ],
  },
];

export function getAnimalPackById(id: AnimalCategoryId): AnimalCategoryPack {
  return ANIMAL_PACKS.find((pack) => pack.id === id) ?? ANIMAL_PACKS[0];
}

export function clonePackEntries(pack: AnimalCategoryPack): AnimalWordEntry[] {
  return pack.entries.map((entry) => ({ ...entry }));
}
