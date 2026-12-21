/** Lab only: the three versions, for the switcher and the index. Notes are for the client, in Albanian. */
export type Version = "ladder" | "facade" | "cut";

export const VERSIONS: readonly { id: Version; n: number; name: string; href: string; about: string }[] = [
  {
    id: "ladder",
    n: 1,
    name: "Shkalla",
    href: "/lab/altitude/1",
    about:
      "Tri kullat në pamje 3/4, dhe majtas një plan katesh: një rresht për çdo lartësi, një kolonë për çdo kullë. Zgjedh lartësinë, pastaj kullën.",
  },
  {
    id: "facade",
    n: 2,
    name: "Fasada",
    href: "/lab/altitude/2",
    about:
      "Si seksioni i sotëm: fasada ballore, një shinë, një vijë ari nga një skaj te tjetri dhe uji poshtë. Kulla A, që qëndron prapa, shfaqet përmes B dhe C kur zgjidhet.",
  },
  {
    id: "cut",
    n: 3,
    name: "Prerja",
    href: "/lab/altitude/3",
    about:
      "Ndërtesa hapet te kati i zgjedhur: pjesa sipër ngrihet dhe shfaqen pllakat e katit, një për çdo kullë që e arrin. Tërhiq ndërtesën për të lëvizur prerjen.",
  },
];
