import { describe, it, expect } from "vitest"
import { render } from "@testing-library/react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../tabs"

describe("Tabs", () => {
  it("renders tabs structure", () => {
    const { container } = render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
      </Tabs>
    )
    expect(container.textContent).toContain("Tab 1")
    expect(container.textContent).toContain("Tab 2")
    // Only the active tab's content is rendered
    expect(container.textContent).toContain("Content 1")
  })
})
