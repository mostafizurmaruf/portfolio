import Image, { type ImageProps } from 'next/image';

/**
 * next/image for pictures set from /settings. Uploads are resized and sent as
 * WebP; images hosted elsewhere can't go through the optimizer, so they load as is.
 */
export function SiteImage({ src, alt, ...props }: Omit<ImageProps, 'src'> & { src: string }) {
  return <Image src={src} alt={alt} unoptimized={!src.startsWith('/')} {...props} />;
}
