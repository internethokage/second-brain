import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Sidebar — dark navy/slate
        sidebar: {
          bg: '#0d1117',
          hover: '#161b22',
          active: '#1c2128',
          border: '#21262d',
          text: '#8b949e',
          'text-active': '#e6edf3',
        },
        // Content — clean near-white
        content: {
          bg: '#0d1117',
          surface: '#161b22',
          border: '#21262d',
          text: '#e6edf3',
          muted: '#8b949e',
        },
        // Accents — purple/indigo
        accent: {
          DEFAULT: '#7c3aed',
          light: '#a78bfa',
          dim: '#312e81',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'monospace'],
      },
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': '#c9d1d9',
            '--tw-prose-headings': '#e6edf3',
            '--tw-prose-lead': '#8b949e',
            '--tw-prose-links': '#a78bfa',
            '--tw-prose-bold': '#e6edf3',
            '--tw-prose-counters': '#8b949e',
            '--tw-prose-bullets': '#484f58',
            '--tw-prose-hr': '#21262d',
            '--tw-prose-quotes': '#8b949e',
            '--tw-prose-quote-borders': '#7c3aed',
            '--tw-prose-captions': '#8b949e',
            '--tw-prose-code': '#e6edf3',
            '--tw-prose-pre-code': '#c9d1d9',
            '--tw-prose-pre-bg': '#161b22',
            '--tw-prose-th-borders': '#21262d',
            '--tw-prose-td-borders': '#21262d',
          },
        },
      },
    },
  },
  plugins: [],
}

export default config
