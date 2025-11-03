import type {SVGProps} from 'react';
import {cn} from '@/lib/utils';

export function SpecSnapLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="1em" height="1em" {...props}>
      <g fill="currentColor">
        <path
          d="M168,40H88A48,48,0,0,0,40,88v80a48,48,0,0,0,48,48h80a48,48,0,0,0,48-48V88A48,48,0,0,0,168,40Zm32,128a32,32,0,0,1-32,32H88a32,32,0,0,1-32-32V88a32,32,0,0,1,32-32h80a32,32,0,0,1,32,32Z"
          opacity=".2"
        />
        <path
          d="M128,72a56,56,0,1,0,56,56A56.06,56.06,0,0,0,128,72Zm0,96a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"
          opacity=".2"
        />
        <path d="M168,32H88A56.06,56.06,0,0,0,32,88v80a56.06,56.06,0,0,0,56,56h80a56.06,56.06,0,0,0,56-56V88A56.06,56.06,0,0,0,168,32Zm0,16a40,40,0,0,1,40,40v80a40,40,0,0,1-40,40H88a40,40,0,0,1-40-40V88a40,40,0,0,1,40-40Z" />
        <path d="M128,88a40,40,0,1,0,40,40A40,40,0,0,0,128,88Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,152Z" />
      </g>
    </svg>
  );
}

export function LoadingSpinner(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('animate-spin', props.className)}
      {...props}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
