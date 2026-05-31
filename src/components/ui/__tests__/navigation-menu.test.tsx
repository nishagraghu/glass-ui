import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuContent,
} from "../navigation-menu"

describe("NavigationMenu", () => {
  it("renders simple links", () => {
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink href="/">Home</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    )
    expect(screen.getByText("Home")).toBeInTheDocument()
  })

  it("renders with glass prop", () => {
    const { container } = render(
      <NavigationMenu glass>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink href="/">Home</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    )
    const glassEl = container.querySelector(".backdrop-blur-md")
    expect(glassEl).toBeInTheDocument()
  })

  it("renders trigger with glass variant", () => {
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger variant="glass">Menu</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul>
                <li><NavigationMenuLink href="/a">A</NavigationMenuLink></li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    )
    const trigger = screen.getByText("Menu").closest("button")
    expect(trigger?.className).toContain("backdrop-blur")
  })
})
