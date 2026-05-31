import type { StorybookConfig } from '@storybook/react-vite';
import { join, dirname } from "path";

const config: StorybookConfig = {
  stories: [
    "../src/components/**/*.stories.@(js|jsx|ts|tsx)"
  ],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-mcp",
    "@storybook/addon-vitest"
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {}
  },
  core: {
    builder: "@storybook/builder-vite"
  },
  staticDirs: ["../public"],
  viteFinal: async (config) => {
    // Ensure proper path resolution for Windows
    if (config.resolve) {
      config.resolve.alias = {
        ...config.resolve.alias,
        '@': join(dirname(__dirname), 'src')
      };
    }
    return config;
  }
};
export default config;
