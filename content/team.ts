import type { Confirmed } from "./site.ts";

// Real people only: real names, real roles, real photographs.
// Put photos in /public/team and set photo to e.g. "/team/first-last.jpg".
// Add or remove entries to match the actual team.
export type Member = {
  name: Confirmed;
  role: Confirmed;
  bio: Confirmed;
  expertise: string[];
  photo: Confirmed;
  linkedin: Confirmed;
};

const unconfirmed: Member = { name: null, role: null, bio: null, expertise: [], photo: null, linkedin: null };

export const team: Member[] = [{ ...unconfirmed }, { ...unconfirmed }, { ...unconfirmed }];
