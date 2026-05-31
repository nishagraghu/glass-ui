import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "../accordion"

describe("Accordion", () => {
  it("renders items", () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="1">
          <AccordionTrigger>Item 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    )
    expect(screen.getByText("Item 1")).toBeInTheDocument()
  })

  it("renders with glass prop", () => {
    const { container } = render(
      <Accordion type="single" glass>
        <AccordionItem value="1" glass>
          <AccordionTrigger glass>Glass Item</AccordionTrigger>
          <AccordionContent>Glass Content</AccordionContent>
        </AccordionItem>
      </Accordion>
    )
    expect(screen.getByText("Glass Item")).toBeInTheDocument()
    const glassWrapper = container.querySelector(".backdrop-blur-md")
    expect(glassWrapper).toBeInTheDocument()
  })
})
