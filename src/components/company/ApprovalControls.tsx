'use client';
import { useState } from 'react';
type Choice = 'approved' | 'rejected' | 'cancelled' | 'changes requested';
export function ApprovalControls() {
  const [choice, setChoice] = useState<Choice | null>(null);
  return (
    <div className="approval-controls">
      <div className="button-row" aria-label="Simulated owner controls">
        {(
          ['approved', 'changes requested', 'rejected', 'cancelled'] as const
        ).map((value) => (
          <button key={value} type="button" onClick={() => setChoice(value)}>
            {value}
          </button>
        ))}
      </div>
      <p role="status">
        {choice
          ? `Prototype selection: ${choice}. Nothing was persisted or sent.`
          : 'These controls only update this browser view.'}
      </p>
    </div>
  );
}
