import { Description, Input, Label, TextField } from "@heroui/react";

export function TextInputField({ label, description }) {
  return (
    <TextField className="w-full" name={label}>
      <Label>{label}</Label>
      <Input placeholder="Enter username" />
      {description && <Description>{description}</Description>}
    </TextField>
  );
}
