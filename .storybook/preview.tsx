import type { Preview } from '@storybook/react-vite'
import React from 'react'
import { ThemeProvider } from '../src/providers/theme-provider'
import '../src/index.css'

// Theme toggle decorator
const withTheme = (Story: React.ComponentType, context: any) => {
  // Get the theme from the globals
  const theme = context.globals.theme || 'light'
  
  return (
    <ThemeProvider defaultTheme={theme}>
      <div className="min-h-screen w-full p-8 transition-colors duration-300" style={{ 
        background: context.globals.backgrounds?.value || 'var(--background)'
      }}>
        <Story />
      </div>
    </ThemeProvider>
  )
}

const preview: Preview = {
  decorators: [withTheme],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: 'hsl(220 33% 98%)',
        },
        {
          name: 'dark',
          value: 'hsl(222.2 84% 4.9%)',
        },
        {
          name: 'gradient',
          value: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        },
        {
          name: 'ocean',
          value: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        },
        {
          name: 'sunset',
          value: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        },
        {
          name: 'midnight',
          value: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        },
      ],
    },
    a11y: {
      test: 'todo'
    },
    docs: {
      toc: true,
      canvas: {
        sourceState: 'shown',
      },
    },
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark', icon: 'moon', title: 'Dark' },
          { value: 'system', icon: 'browser', title: 'System' },
        ],
        showName: true,
      },
    },
  },
};

export default preview;
