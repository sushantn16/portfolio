/** The floors of No. 16, top down. Each is a section of the home page; see src/components/House.astro. */
export interface Floor {
  /** German lifts count from 0, the ground floor. */
  n: number;
  id: string;
  label: string;
  /** Vertical centre of the floor in the drawing (viewBox units), for its label. */
  y: number;
}

export const floors: Floor[] = [
  { n: 5, id: 'about', label: 'About', y: 70 },
  { n: 4, id: 'writing', label: 'Writing', y: 152 },
  { n: 3, id: 'experience', label: 'Experience', y: 226 },
  { n: 2, id: 'projects', label: 'Projects', y: 303 },
  { n: 1, id: 'outside-work', label: 'Outside work', y: 382 },
  { n: 0, id: 'contact', label: 'Contact', y: 512 },
];

export const floor = (id: string): Floor => {
  const found = floors.find((f) => f.id === id);
  if (!found) throw new Error(`No floor for section "${id}".`);
  return found;
};
