import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "../dialog"
import { Button } from "../button"

describe("Dialog", () => {
  it("opens on trigger click", async () => {
    const user = userEvent.setup()
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Dialog Title</DialogTitle>
          <DialogDescription>Dialog Desc</DialogDescription>
        </DialogContent>
      </Dialog>
    )
    await user.click(screen.getByText("Open"))
    expect(screen.getByText("Dialog Title")).toBeInTheDocument()
  })
})
