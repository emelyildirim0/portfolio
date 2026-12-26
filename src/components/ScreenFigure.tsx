import Image from "next/image";

type Props = {
  screen: { src: string; width: number; height: number; caption: string };
  openLabel: string;
  priority?: boolean;
};

/** A project screen. It opens in full size, because its text is small on a phone. */
export function ScreenFigure({ screen, openLabel, priority }: Props) {
  const wide = screen.width > 2000;
  return (
    <figure className={wide ? "screen wide" : "screen"}>
      <a href={screen.src} target="_blank" rel="noopener" aria-label={`${openLabel}: ${screen.caption}`}>
        <Image
          src={screen.src}
          width={screen.width}
          height={screen.height}
          alt=""
          sizes={wide ? "(max-width: 1250px) 100vw, 1200px" : "(max-width: 800px) 100vw, 580px"}
          loading={priority ? "eager" : "lazy"}
        />
      </a>
      <figcaption>{screen.caption}</figcaption>
    </figure>
  );
}
