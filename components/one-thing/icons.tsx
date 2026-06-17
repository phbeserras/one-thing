import type { SVGProps } from "react"

/**
 * App logo: a green circle with a stylized "1".
 * Colors come from the design tokens so the mark stays in sync with the theme:
 * the circle uses `--primary` and the numeral uses `--primary-foreground`.
 */
export function OneThingLogo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 109 111"
      fill="none"
      role="img"
      aria-label="One Thing"
      className={className}
      {...props}
    >
      <circle cx="54.5" cy="54" r="54" className="fill-brand" />
      <path
        d="M54.2617 111V52.2L55.9617 53.7C54.9617 55.7667 53.5284 57.7 51.6617 59.5C49.7951 61.2333 47.5951 62.7333 45.0617 64C42.5951 65.2 39.8284 66.1 36.7617 66.7V51.7C39.2284 51.3667 41.7951 50.5667 44.4617 49.3C47.1284 47.9667 49.5284 46.4 51.6617 44.6C53.8617 42.7333 55.4284 40.8667 56.3617 39H69.2617V111H54.2617Z"
        className="fill-brand-foreground"
      />
    </svg>
  )
}

/** Star icon shown inside the submit button. */
export function StarIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M5.825 21L7.45 13.975L2 9.25L9.2 8.625L12 2L14.8 8.625L22 9.25L16.55 13.975L18.175 21L12 17.275L5.825 21Z" />
    </svg>
  )
}
