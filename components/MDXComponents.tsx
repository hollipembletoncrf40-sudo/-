import Link from 'next/link';
import { ComponentProps } from 'react';

export const MDXComponents = {
  a: (props: ComponentProps<'a'>) => {
    const href = props.href || '';
    if (href.startsWith('/')) {
      return <Link href={href}>{props.children}</Link>;
    }
    return (
      <a {...props} target="_blank" rel="noreferrer noopener">
        {props.children}
      </a>
    );
  },
  img: (props: ComponentProps<'img'>) => (
    // Use native img for simplicity with static export
    <img {...props} className={`rounded ${props.className || ''}`} />
  ),
};
