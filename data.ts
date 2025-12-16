import { Project } from './types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Hyperdrive',
    category: 'E-Comm / Strategy',
    description: 'Rebranding a failing tech startup into a market leader.',
    status: 'LIVE',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
    year: '2024',
    client: 'Hyperdrive Systems',
    services: ['Brand Strategy', 'Visual Identity', 'Web Design', 'Copywriting'],
    challenge: "They were boring. Deadly boring. Their tech was revolutionary, but their brand looked like a PowerPoint presentation from 2003. They were invisible in a saturated market of 'disruptors'.",
    solution: "We stripped the corporate veneer and injected pure adrenaline. We built a visual language based on speed, motion, and controlled chaos. High-contrast typography, glitched visuals, and a voice that screams innovation rather than whispering it.",
    result: "300% increase in lead gen within 30 days. Investors stopped scrolling. Competitors started copying. Total market dominance secured.",
    gallery: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2664&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?q=80&w=2637&auto=format&fit=crop'
    ]
  },
  {
    id: '2',
    title: 'Synthetico',
    category: '3D / Packaging',
    description: 'Cyberpunk inspired packaging for energy supplements.',
    status: 'LIVE',
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop',
    year: '2023',
    client: 'Synthetico Labs',
    services: ['Packaging Design', '3D Rendering', 'Art Direction'],
    challenge: "The supplement aisle is a sea of white plastic and fake doctors. Synthetico needed to target gamers and night-owls who live in the digital realm. They needed to look like an upgrade item for your actual body.",
    solution: "We went full dystopia. Holographic foils, neon gradients against matte black textures, and 3D assets that look like they were ripped from a game engine. The packaging isn't just a container; it's a collectible artifact.",
    result: "Sold out the initial run in 48 hours via TikTok. Featured in 3 major design blogs. The product became a desk accessory flex for streamers.",
    gallery: [
      'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?q=80&w=2664&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1535378437327-1e092890e163?q=80&w=2671&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2670&auto=format&fit=crop'
    ]
  },
  {
    id: '3',
    title: 'Acid House',
    category: 'Event / Identity',
    description: 'Visual system for an underground Berlin techno festival.',
    status: 'ARCHIVED',
    imageUrl: 'https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=2679&auto=format&fit=crop',
    year: '2023',
    client: 'Underground Collective',
    services: ['Event Branding', 'Motion Graphics', 'Merch Design'],
    challenge: "Capturing the raw, sweaty, strobe-lit energy of a warehouse rave without using cliché stock photos of crowds. The identity needed to feel illegal, transient, and hypnotic.",
    solution: "Typography that melts. Colors that burn retinas. We created a generative visual system that reacted to audio BPM. The logo was never static—it was always vibrating, expanding, and distorting, just like the bass.",
    result: "The merch outsold the ticket revenue. The posters were being stolen off walls across Berlin. It became a cult status event before the doors even opened.",
    gallery: [
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2670&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1514525253440-b393452e3383?q=80&w=2666&auto=format&fit=crop'
    ]
  }
];