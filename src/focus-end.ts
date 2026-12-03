/** Focuses a text field with the cursor after its last character, so typing resumes there. */
export function focusAtEnd(element: HTMLInputElement | HTMLTextAreaElement | null) {
  if (!element) return
  element.focus()
  const end = element.value.length
  element.setSelectionRange(end, end)
}
