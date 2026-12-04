import React from 'react';

export function Field({ label, children }) {
  return <label className="field">{label}{children}</label>;
}
