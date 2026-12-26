import { SITE } from "./site.js";

export const TEAM = [
  SITE.contacts.lead,
  SITE.contacts.faculty,
].filter((person) => person.name && !person.name.startsWith("REPLACE ME"));
