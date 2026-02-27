// place files you want to import through the `$lib` alias in this folder.
// lib/index.ts

// data shape from the Met Museum API
export type MetMuseumHolding = {
  objectID: number;
  isPublicDomain: boolean;
  primaryImage: string;
  primaryImageSmall: string;
  department: string;
  title: string;
  artistDisplayName: string;
  artistDisplayBio: string;
  medium: string;
  dimensions: string;
  repository: string;
  objectURL: string;
};