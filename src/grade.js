// The grading rules published in the CellSort AI README.
export function gradeCell({ health, temperature, voltage, swollen }) {
  const unsafe = swollen || temperature > 45 || voltage < 2.5;
  if (unsafe) return { grade: 'C', action: 'Recycle, after expert handling', unsafe };
  if (health >= 80) return { grade: 'A', action: 'Reuse, for example in home energy storage', unsafe };
  if (health >= 70) return { grade: 'B', action: 'Repurpose for lighter work', unsafe };
  return { grade: 'C', action: 'Recycle', unsafe };
}
