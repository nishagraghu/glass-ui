import type { Meta, StoryObj } from '@storybook/react';
import { Combobox } from './combobox';
import { useState } from 'react';

const meta = {
  title: 'UI/Combobox',
  component: Combobox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

const frameworks = [
  { value: "next.js", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt.js", label: "Nuxt.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "angular", label: "Angular" },
  { value: "vue", label: "Vue.js" },
  { value: "react", label: "React" },
]

export const Default: Story = {
  args: {
    options: frameworks,
    placeholder: "Select framework...",
    searchPlaceholder: "Search frameworks...",
    emptyMessage: "No framework found.",
  },
  render: (args) => {
    const [value, setValue] = useState("")
    return <Combobox {...args} value={value} onChange={setValue} />
  },
};

export const WithValue: Story = {
  args: {
    options: frameworks,
    placeholder: "Select framework...",
    searchPlaceholder: "Search frameworks...",
  },
  render: (args) => {
    const [value, setValue] = useState("next.js")
    return <Combobox {...args} value={value} onChange={setValue} />
  },
};

export const Disabled: Story = {
  args: {
    options: frameworks,
    placeholder: "Select framework...",
    disabled: true,
  },
  render: (args) => {
    const [value, setValue] = useState("")
    return <Combobox {...args} value={value} onChange={setValue} />
  },
};

export const WithDisabledOptions: Story = {
  args: {
    options: [
      { value: "react", label: "React" },
      { value: "vue", label: "Vue.js" },
      { value: "angular", label: "Angular", disabled: true },
      { value: "svelte", label: "Svelte" },
    ],
    placeholder: "Select framework...",
  },
  render: (args) => {
    const [value, setValue] = useState("")
    return <Combobox {...args} value={value} onChange={setValue} />
  },
};

export const LargeList: Story = {
  args: {
    options: [
      { value: "afghanistan", label: "Afghanistan" },
      { value: "albania", label: "Albania" },
      { value: "algeria", label: "Algeria" },
      { value: "andorra", label: "Andorra" },
      { value: "angola", label: "Angola" },
      { value: "argentina", label: "Argentina" },
      { value: "armenia", label: "Armenia" },
      { value: "australia", label: "Australia" },
      { value: "austria", label: "Austria" },
      { value: "azerbaijan", label: "Azerbaijan" },
      { value: "bahamas", label: "Bahamas" },
      { value: "bahrain", label: "Bahrain" },
      { value: "bangladesh", label: "Bangladesh" },
      { value: "barbados", label: "Barbados" },
      { value: "belarus", label: "Belarus" },
      { value: "belgium", label: "Belgium" },
      { value: "belize", label: "Belize" },
      { value: "benin", label: "Benin" },
      { value: "bhutan", label: "Bhutan" },
      { value: "bolivia", label: "Bolivia" },
    ],
    placeholder: "Select country...",
    searchPlaceholder: "Search countries...",
    emptyMessage: "No country found.",
  },
  render: (args) => {
    const [value, setValue] = useState("")
    return <Combobox {...args} value={value} onChange={setValue} />
  },
};

export const DarkMode: Story = {
  args: {
    options: frameworks,
    placeholder: "Select framework...",
    searchPlaceholder: "Search frameworks...",
  },
  render: (args) => {
    const [value, setValue] = useState("next.js")
    return <Combobox {...args} value={value} onChange={setValue} />
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};
