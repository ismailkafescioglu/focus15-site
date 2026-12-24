// What a message can be about. The form shows the labels; the email's
// subject line uses them too. A link can preselect one: /contact?about=<id>.
export const CONTACT_TOPICS = [
  { id: "growth-match", label: "Growth Match" },
  { id: "stratups", label: "Stratups" },
  { id: "4w1n", label: "4W1N" },
  { id: "local-authority", label: "Local authority programme" },
  { id: "other", label: "Something else" },
] as const;

export function topicLabel(id: unknown): string | null {
  return CONTACT_TOPICS.find((t) => t.id === id)?.label ?? null;
}
