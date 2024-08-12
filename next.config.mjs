import withLess from "next-with-less";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

/** @type {import('next').NextConfig} */
const nextConfig = withLess({
  reactStrictMode: true,
  lessLoaderOptions: {
    lessOptions: {
      modifyVars: {
        "@primary-color": "#1890ff",
      },
      javascriptEnabled: true,
    },
  },
});

export default nextConfig;
