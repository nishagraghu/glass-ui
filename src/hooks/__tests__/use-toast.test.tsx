import { describe, it, expect } from "vitest"
import { renderHook, act } from "@testing-library/react"

// We need to import the useToast hook from a fresh module each time
// because it uses module-level state (memoryState, listeners).
// Instead, we just use the instance-level state returned by the hook.
import { useToast } from "../../hooks/use-toast"

describe("useToast", () => {
  it("returns toast function and toasts array", () => {
    const { result } = renderHook(() => useToast())
    expect(result.current.toasts).toBeDefined()
    expect(typeof result.current.toast).toBe("function")
  })

  it("adds a toast", () => {
    const { result } = renderHook(() => useToast())
    act(() => {
      result.current.toast({ title: "Test Toast", description: "Hello" })
    })
    expect(result.current.toasts).toHaveLength(1)
    expect(result.current.toasts[0].title).toBe("Test Toast")
    expect(result.current.toasts[0].description).toBe("Hello")
  })

  it("dismiss marks toast as closed", () => {
    // The toast system uses TOAST_LIMIT=1 and delayed removal.
    // dismiss() sets open=false via DISMISS_TOAST, but REMOVE_TOAST
    // happens after a timeout. We just verify open becomes false.
    const { result } = renderHook(() => useToast())
    let toastId = ""
    act(() => {
      const t = result.current.toast({ title: "Dismiss Me" })
      toastId = t.id
    })
    expect(result.current.toasts).toHaveLength(1)
    act(() => {
      result.current.dismiss(toastId)
    })
    // The toast still exists but is closed
    expect(result.current.toasts).toHaveLength(1)
    expect(result.current.toasts[0].open).toBe(false)
  })

  it("dismiss can dispatch", () => {
    const { result } = renderHook(() => useToast())
    act(() => {
      result.current.toast({ title: "X" })
    })
    // Dismiss all (no id)
    act(() => {
      result.current.dismiss()
    })
    expect(result.current.toasts).toHaveLength(1)
    expect(result.current.toasts[0].open).toBe(false)
  })
})
