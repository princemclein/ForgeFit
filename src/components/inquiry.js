export const inbox = "forgefit@gmail.com";

export function draftUrl(fields, plan) {
  const subject = plan ? `ForgeFit membership inquiry - ${plan}` : fields.get("Subject");
  const body = Array.from(fields)
    .filter(([key, value]) => key !== "Subject" && value.trim())
    .map(([key, value]) => `${key}: ${value.trim()}`)
    .join("\r\n");
  return `mailto:${inbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function openDraft(event, plan) {
  event.preventDefault();
  window.location.href = draftUrl(new FormData(event.currentTarget), plan);
}
