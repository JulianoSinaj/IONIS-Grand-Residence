import Image from "next/image";

/** One picture, edge to edge, that holds still while the page scrolls past it. No words. */
export function Vista() {
  return (
    <div className="vista" data-chapter data-tone="dark">
      <div className="vista-still">
        <Image
          src="/images/renders/shore-dusk.webp"
          alt="The Ionis Grand above the beach at dusk, its lights reflected in the bay"
          fill
          quality={92}
          sizes="(max-width: 40rem) and (orientation: portrait) 165vw, 138vw"
        />
      </div>
    </div>
  );
}
