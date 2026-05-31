import type { Meta, StoryObj } from '@storybook/react'
import {
  Modal,
  ModalTrigger,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
  ModalClose,
} from './modal'
import { Button } from './button'
import { Input } from './input'
import { Label } from './label'

const meta = {
  title: 'UI/Modal',
  component: Modal,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Modal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button variant="outline">Open Modal</Button>
      </ModalTrigger>
      <ModalContent size="md" position="center">
        <ModalHeader>
          <ModalTitle>Edit Profile</ModalTitle>
          <ModalDescription>
            Update your account information. Click save when you're done.
          </ModalDescription>
        </ModalHeader>
        <ModalBody>
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" defaultValue="Jane Doe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="jane@example.com" />
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="outline">Cancel</Button>
          </ModalClose>
          <Button>Save Changes</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
}

export const Sizes: Story = {
  render: () => {
    const sizes = ['sm', 'md', 'lg', 'xl', '2xl'] as const
    return (
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <Modal key={size}>
            <ModalTrigger asChild>
              <Button variant="outline">{size}</Button>
            </ModalTrigger>
            <ModalContent size={size}>
              <ModalHeader>
                <ModalTitle>Size: {size}</ModalTitle>
                <ModalDescription>
                  This modal uses the <code className="text-xs bg-muted px-1 rounded">{size}</code> size variant.
                </ModalDescription>
              </ModalHeader>
              <ModalBody>
                <p className="text-sm text-muted-foreground">
                  Modals can be sized from sm to 4xl, plus a full-screen variant.
                </p>
              </ModalBody>
              <ModalFooter>
                <ModalClose asChild>
                  <Button variant="outline">Close</Button>
                </ModalClose>
              </ModalFooter>
            </ModalContent>
          </Modal>
        ))}
      </div>
    )
  },
}

export const Positions: Story = {
  render: () => {
    const positions = [
      { value: 'center' as const, label: 'Center' },
      { value: 'top' as const, label: 'Top' },
      { value: 'bottom' as const, label: 'Bottom' },
      { value: 'left' as const, label: 'Left' },
      { value: 'right' as const, label: 'Right' },
    ]
    return (
      <div className="flex flex-wrap gap-2">
        {positions.map(({ value, label }) => (
          <Modal key={value}>
            <ModalTrigger asChild>
              <Button variant="outline">{label}</Button>
            </ModalTrigger>
            <ModalContent size="sm" position={value}>
              <ModalHeader>
                <ModalTitle>Position: {label}</ModalTitle>
              </ModalHeader>
              <ModalBody>
                <p className="text-sm text-muted-foreground">
                  This modal slides in from the {label.toLowerCase()}.
                </p>
              </ModalBody>
              <ModalFooter>
                <ModalClose asChild>
                  <Button variant="outline">Close</Button>
                </ModalClose>
              </ModalFooter>
            </ModalContent>
          </Modal>
        ))}
      </div>
    )
  },
}

export const FullScreen: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button variant="outline">Full Screen</Button>
      </ModalTrigger>
      <ModalContent size="full">
        <ModalHeader>
          <ModalTitle>Full-Screen Modal</ModalTitle>
          <ModalDescription>
            This modal fills almost the entire viewport.
          </ModalDescription>
        </ModalHeader>
        <ModalBody className="overflow-y-auto">
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Use <code>size="full"</code> for full-screen overlays like settings panels,
              search dialogs, or complex forms that need maximum space.
            </p>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="p-4 rounded-lg border bg-muted/30">
                <h4 className="font-medium">Section {i + 1}</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Example content to demonstrate scrolling.
                </p>
              </div>
            ))}
          </div>
        </ModalBody>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="outline">Close</Button>
          </ModalClose>
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
}

export const GlassModal: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button variant="glass">Open Glass Modal</Button>
      </ModalTrigger>
      <ModalContent size="md">
        <ModalHeader>
          <ModalTitle>Glassmorphism Modal</ModalTitle>
          <ModalDescription>
            The default glass styling with enhanced backdrop blur.
          </ModalDescription>
        </ModalHeader>
        <ModalBody>
          <p className="text-sm text-muted-foreground">
            All modals use glass styling by default with translucent backgrounds,
            backdrop blur, and subtle borders. Set <code>glass={"{false}"}</code> to
            use the solid theme background instead.
          </p>
        </ModalBody>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="outline">Close</Button>
          </ModalClose>
          <Button variant="glass-primary">Confirm</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
  parameters: { backgrounds: { default: 'gradient' } },
}

export const NoGlass: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button variant="outline">Solid Modal</Button>
      </ModalTrigger>
      <ModalContent size="md" glass={false}>
        <ModalHeader>
          <ModalTitle>Standard Modal</ModalTitle>
          <ModalDescription>
            No glass effect — uses the theme background.
          </ModalDescription>
        </ModalHeader>
        <ModalBody>
          <p className="text-sm text-muted-foreground">
            Set <code>glass={"{false}"}</code> to disable glass styling.
          </p>
        </ModalBody>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="outline">Close</Button>
          </ModalClose>
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
}

export const AlertModal: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button variant="destructive">Delete Account</Button>
      </ModalTrigger>
      <ModalContent size="sm" hideClose>
        <ModalHeader>
          <ModalTitle>Delete Account?</ModalTitle>
          <ModalDescription>
            This action cannot be undone. All your data will be permanently removed.
          </ModalDescription>
        </ModalHeader>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="outline">Cancel</Button>
          </ModalClose>
          <Button variant="destructive">Yes, Delete</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
}

export const DarkMode: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button variant="outline">Open Modal</Button>
      </ModalTrigger>
      <ModalContent size="md">
        <ModalHeader>
          <ModalTitle>Dark Mode Modal</ModalTitle>
          <ModalDescription>
            Glass styling adapts automatically in dark mode.
          </ModalDescription>
        </ModalHeader>
        <ModalBody>
          <div className="space-y-2">
            <Label htmlFor="dark-input">Example Field</Label>
            <Input id="dark-input" placeholder="Type something..." />
          </div>
        </ModalBody>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="outline">Close</Button>
          </ModalClose>
          <Button>Save</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
  parameters: { backgrounds: { default: 'dark' } },
}
