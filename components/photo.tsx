import Image from "next/image";

// Stock photographs (see docs/PHOTO_CREDITS.md). They set the mood and never stand for staff, clients or real work.
// To use a company photograph, replace the file of the same name in /public/photos.
type Props = { name: string; alt?: string; ratio?: string; sizes?: string };

export const Photo = ({ name, alt = "", ratio = "3 / 2", sizes = "(min-width: 56rem) 50vw, 100vw" }: Props) => (
  <div className="photo" style={{ aspectRatio: ratio }}>
    <Image src={`/photos/${name}.jpg`} alt={alt} fill sizes={sizes} />
  </div>
);
