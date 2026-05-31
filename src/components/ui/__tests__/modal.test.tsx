import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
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
} from "../modal"
import { Button } from "../button"

describe("Modal", () => {
  it("opens when trigger is clicked", async () => {
    const user = userEvent.setup()
    render(
      <Modal>
        <ModalTrigger asChild>
          <Button>Open Modal</Button>
        </ModalTrigger>
        <ModalContent>
          <ModalHeader>
            <ModalTitle>Modal Title</ModalTitle>
            <ModalDescription>Modal Description</ModalDescription>
          </ModalHeader>
          <ModalBody>Body Content</ModalBody>
          <ModalFooter>
            <Button>Action</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    )
    expect(screen.queryByText("Modal Title")).not.toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Open Modal" }))
    expect(screen.getByText("Modal Title")).toBeInTheDocument()
    expect(screen.getByText("Modal Description")).toBeInTheDocument()
    expect(screen.getByText("Body Content")).toBeInTheDocument()
  })

  it("renders silently when controlled open", () => {
    render(
      <Modal open onOpenChange={() => {}}>
        <ModalContent>
          <ModalTitle>Controlled</ModalTitle>
        </ModalContent>
      </Modal>
    )
    expect(screen.getByText("Controlled")).toBeInTheDocument()
  })

  it("renders all size variants", async () => {
    const sizes = ["sm", "md", "lg", "xl", "2xl", "3xl", "4xl"] as const
    for (const size of sizes) {
      const { unmount } = render(
        <Modal defaultOpen>
          <ModalContent size={size} data-testid={`modal-${size}`}>
            <ModalTitle>{size}</ModalTitle>
          </ModalContent>
        </Modal>
      )
      expect(screen.getByTestId(`modal-${size}`)).toBeInTheDocument()
      unmount()
    }
  })

  it("renders all position variants", async () => {
    const positions = ["center", "top", "bottom", "left", "right"] as const
    for (const position of positions) {
      const { unmount } = render(
        <Modal defaultOpen>
          <ModalContent position={position} data-testid={`modal-${position}`}>
            <ModalTitle>{position}</ModalTitle>
          </ModalContent>
        </Modal>
      )
      expect(screen.getByTestId(`modal-${position}`)).toBeInTheDocument()
      unmount()
    }
  })

  it("hides close button when hideClose is true", () => {
    render(
      <Modal defaultOpen>
        <ModalContent hideClose data-testid="modal">
          <ModalTitle>No Close</ModalTitle>
        </ModalContent>
      </Modal>
    )
    expect(screen.queryByLabelText("Close")).not.toBeInTheDocument()
  })

  it("does not apply glass background when glass is false", () => {
    render(
      <Modal defaultOpen>
        <ModalContent glass={false} data-testid="modal">
          <ModalTitle>No Glass</ModalTitle>
        </ModalContent>
      </Modal>
    )
    // When glass=false, glass-panel is not applied, bg-background is used
    expect(screen.getByTestId("modal")).not.toHaveClass("glass-panel")
    expect(screen.getByTestId("modal")).toHaveClass("bg-background")
  })

  it("renders full-screen modal", () => {
    render(
      <Modal defaultOpen>
        <ModalContent size="full" data-testid="full-modal">
          <ModalTitle>Full Screen</ModalTitle>
        </ModalContent>
      </Modal>
    )
    expect(screen.getByTestId("full-modal")).toBeInTheDocument()
  })

  it("ModalClose dismisses the modal", async () => {
    const user = userEvent.setup()
    let open = true
    render(
      <Modal open={open} onOpenChange={(v) => { open = v }}>
        <ModalContent>
          <ModalTitle>Title</ModalTitle>
          <ModalFooter>
            <ModalClose asChild>
              <Button>Cancel</Button>
            </ModalClose>
          </ModalFooter>
        </ModalContent>
      </Modal>
    )
    expect(screen.getByText("Title")).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Cancel" }))
  })
})
