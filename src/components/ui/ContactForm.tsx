"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import InputBase from "@mui/material/InputBase";
import Typography from "@mui/material/Typography";
import { site } from "@/data/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const field = { width: 1, bgcolor: "#f8f3ec", fontSize: { xs: 14.4, sm: 16 }, color: "text.primary", border: "1px solid transparent", "&.Mui-focused": { borderColor: "text.disabled" }, "&.Mui-error": { borderColor: "secondary.main" } };
const pill = { ...field, height: { xs: 45, sm: 50 }, px: { xs: "27px", sm: "30px" }, borderRadius: 25 };

/** `split` puts the message beside the other fields from tablet up. */
export default function ContactForm({ split = false }: { split?: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState("");

  // There is no backend yet: the message goes to email if one is set, otherwise to the Instagram chat.
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const next: Errors = {};
    if (!get("name")) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(get("email"))) next.email = "Please enter a valid email address.";
    if (!get("message")) next.message = "Please write a message.";
    setErrors(next);
    setNotice("");
    const invalid = Object.keys(next)[0];
    if (invalid) {
      (event.currentTarget.elements.namedItem(invalid) as HTMLElement | null)?.focus();
      return;
    }
    const body = `${get("message")}\n\n${get("name")}\n${get("email")}`;
    if (!site.contact.email) {
      const text = get("subject") ? `${get("subject")}\n\n${body}` : body;
      const copied = await navigator.clipboard.writeText(text).then(() => true, () => false);
      window.open(site.links.instagramChat, "_blank", "noopener,noreferrer");
      setNotice(copied ? "Your message is copied. Paste it into our Instagram chat to send it." : "Please send us your message in our Instagram chat.");
      return;
    }
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(get("subject") || "Website enquiry")}&body=${encodeURIComponent(body)}`;
  };

  const input = (name: "name" | "email" | "subject" | "message", label: string, extra: object = {}) => {
    const error = errors[name as keyof Errors];
    return (
      <div>
        <InputBase name={name} placeholder={label} error={!!error} sx={pill} inputProps={{ "aria-label": label, "aria-describedby": error ? `${name}-error` : undefined }} {...extra} />
        {error && <Typography id={`${name}-error`} role="alert" sx={{ mt: "4px", pl: "20px", fontSize: 12, lineHeight: "16px", color: "secondary.main" }}>{error}</Typography>}
      </div>
    );
  };

  return (
    <Box component="form" noValidate onSubmit={submit} sx={{ display: "grid", rowGap: { xs: "18px", sm: "20px" }, columnGap: "30px", gridTemplateColumns: split ? { xs: "minmax(0,1fr)", sm: "repeat(2, minmax(0,1fr))" } : "minmax(0,1fr)" }}>
      <Box sx={{ display: "grid", gap: { xs: "18px", sm: "20px" }, alignContent: "start" }}>
        {input("name", "Your name", { autoComplete: "name" })}
        {input("email", "Your email", { type: "email", autoComplete: "email" })}
        {input("subject", "Subject")}
      </Box>
      {input("message", "Your message", { multiline: true, sx: { ...field, height: { xs: 168, sm: 188 }, p: { xs: "12px 27px", sm: "14px 30px" }, borderRadius: "10px", alignItems: "flex-start", "& textarea": { height: "100% !important", overflow: "auto !important" } } })}
      <ButtonBase type="submit" sx={{ gridColumn: "1 / -1", mt: split ? "22px" : 0, height: { xs: 45, sm: 50 }, borderRadius: 25, bgcolor: "secondary.main", color: "#fff", typography: "button", transition: "background-color .3s", "&:hover": { bgcolor: "primary.main" } }}>Send a message</ButtonBase>
      {notice && <Typography role="status" sx={{ gridColumn: "1 / -1", textAlign: "center", fontSize: 14, lineHeight: "20px" }}>{notice} <Box component="a" href={site.links.instagramChat} target="_blank" rel="noopener noreferrer" sx={{ textDecoration: "underline" }}>Open chat</Box></Typography>}
    </Box>
  );
}
