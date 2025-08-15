import React, { useState } from "react";

export default function AddItemForm({ section, onAdd }) {
  const [form, setForm] = useState({ title: "", description: "", url: "" });

  const submit = () => {
    if (!form.title.trim()) return;
    onAdd(section, { ...form, url: form.url || null });
    setForm({ title: "", description: "", url: "" });
  };

  return (
    <div style={{ marginBottom: 12 }}>
      <strong style={{ textTransform: "capitalize" }}>{section}</strong><br />
      <input
        placeholder="Title"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
        style={{ marginRight: 8 }}
      />
      <input
        placeholder="Description"
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
        style={{ marginRight: 8 }}
      />
      <input
        placeholder="URL (optional)"
        value={form.url}
        onChange={e => setForm({ ...form, url: e.target.value })}
        style={{ marginRight: 8 }}
      />
      <button onClick={submit}>Add</button>
    </div>
  );
}