import type { Meta, StoryObj } from '@storybook/react';
import { LoginTemplate } from './login';

const meta = {
  title: 'Templates/Login',
  component: LoginTemplate,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof LoginTemplate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
