import type { Meta, StoryObj } from '@storybook/react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './accordion';

const meta = {
  title: 'UI/Accordion',
  component: Accordion,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    type: 'single' as const,
    collapsible: true,
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Accordion {...args} className="w-[400px]">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA design pattern.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>
          Yes. It comes with default styles that matches the other components' aesthetic.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Is it animated?</AccordionTrigger>
        <AccordionContent>
          Yes. It's animated by default, but you can disable it if you prefer.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const Multiple: Story = {
  args: {
    type: 'multiple' as const,
  },
  render: (args) => (
    <Accordion {...args} className="w-[400px]">
      <AccordionItem value="item-1">
        <AccordionTrigger>First Item</AccordionTrigger>
        <AccordionContent>
          This is the first item's content. Multiple items can be open at once.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Second Item</AccordionTrigger>
        <AccordionContent>
          This is the second item's content. Multiple items can be open at once.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Third Item</AccordionTrigger>
        <AccordionContent>
          This is the third item's content. Multiple items can be open at once.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const WithGlass: Story = {
  render: (args) => (
    <Accordion {...args} className="w-[400px]" glass>
      <AccordionItem value="item-1" glass>
        <AccordionTrigger glass>Glass Accordion Item 1</AccordionTrigger>
        <AccordionContent>
          Uses the new <code>glass</code> prop on Accordion, AccordionItem, and AccordionTrigger.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2" glass>
        <AccordionTrigger glass>Glass Accordion Item 2</AccordionTrigger>
        <AccordionContent>
          Translucent borders and hover effects with backdrop blur.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3" glass>
        <AccordionTrigger glass>Glass Accordion Item 3</AccordionTrigger>
        <AccordionContent>
          Works on gradient or image backgrounds.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  parameters: {
    backgrounds: { default: 'gradient' },
  },
};

export const DarkMode: Story = {
  render: (args) => (
    <Accordion {...args} className="w-[400px]">
      <AccordionItem value="item-1">
        <AccordionTrigger>Dark Mode Item 1</AccordionTrigger>
        <AccordionContent>
          This is how the accordion looks in dark mode.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Dark Mode Item 2</AccordionTrigger>
        <AccordionContent>
          All components adapt to the dark theme automatically.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
  },
};
