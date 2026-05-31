import type { Meta, StoryObj } from '@storybook/react';
import { MultiSelect } from './multiselect';
import { useState } from 'react';

const meta = {
  title: 'UI/MultiSelect',
  component: MultiSelect,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof MultiSelect>;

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

const skills = [
  { value: "react", label: "React" },
  { value: "typescript", label: "TypeScript" },
  { value: "javascript", label: "JavaScript" },
  { value: "node", label: "Node.js" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "docker", label: "Docker" },
  { value: "kubernetes", label: "Kubernetes" },
  { value: "aws", label: "AWS" },
  { value: "gcp", label: "Google Cloud" },
]

export const Default: Story = {
  args: {
    options: frameworks,
    placeholder: "Select frameworks...",
    searchPlaceholder: "Search frameworks...",
    emptyMessage: "No framework found.",
    className: "w-[300px]",
  },
  render: (args) => {
    const [value, setValue] = useState<string[]>([])
    return <MultiSelect {...args} value={value} onChange={setValue} />
  },
};

export const WithValues: Story = {
  args: {
    options: frameworks,
    placeholder: "Select frameworks...",
    className: "w-[300px]",
  },
  render: (args) => {
    const [value, setValue] = useState<string[]>(["next.js", "react"])
    return <MultiSelect {...args} value={value} onChange={setValue} />
  },
};

export const ManySelections: Story = {
  args: {
    options: skills,
    placeholder: "Select skills...",
    searchPlaceholder: "Search skills...",
    className: "w-[350px]",
  },
  render: (args) => {
    const [value, setValue] = useState<string[]>(["react", "typescript", "node", "docker", "aws"])
    return <MultiSelect {...args} value={value} onChange={setValue} />
  },
};

export const LimitedDisplay: Story = {
  args: {
    options: skills,
    placeholder: "Select skills...",
    className: "w-[350px]",
    maxCount: 2,
  },
  render: (args) => {
    const [value, setValue] = useState<string[]>(["react", "typescript", "node", "docker"])
    return <MultiSelect {...args} value={value} onChange={setValue} />
  },
};

export const Disabled: Story = {
  args: {
    options: frameworks,
    placeholder: "Select frameworks...",
    disabled: true,
    className: "w-[300px]",
  },
  render: (args) => {
    const [value, setValue] = useState<string[]>(["next.js"])
    return <MultiSelect {...args} value={value} onChange={setValue} />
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
    placeholder: "Select countries...",
    searchPlaceholder: "Search countries...",
    className: "w-[350px]",
  },
  render: (args) => {
    const [value, setValue] = useState<string[]>(["australia", "austria"])
    return <MultiSelect {...args} value={value} onChange={setValue} />
  },
};

export const DarkMode: Story = {
  args: {
    options: frameworks,
    placeholder: "Select frameworks...",
    className: "w-[300px]",
  },
  render: (args) => {
    const [value, setValue] = useState<string[]>(["next.js", "react", "astro"])
    return <MultiSelect {...args} value={value} onChange={setValue} />
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};
