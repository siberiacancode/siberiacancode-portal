import { createMDX } from 'fumadocs-mdx/next';
import process from 'node:process';

export default createMDX()({
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: process.cwd() },
  devIndicators: false
});
