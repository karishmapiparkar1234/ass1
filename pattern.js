// Empty grid create karne ka function
export function createEmptyGrid(rows, cols) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => 0)
  );
}

// DNA helix pattern banane ka function
export function generateDNA(rows, cols, shift = 0) {
  const grid = createEmptyGrid(rows, cols);

  for (let i = 0; i < rows; i++) {
    // Top and bottom green bars
    if (i === 0 || i === rows - 1) {
      for (let j = 0; j < cols; j++) {
        grid[i][j] = 3; // green
      }
      continue;
    }

    // Helix shifting (scrolling animation ke liye)
    const offset = (i + shift) % (cols - 2);
    const left = offset + 1;
    const right = cols - 2 - offset;

    // Alternate colors for strands
    grid[i][left] = (i % 2 === 0 ? 1 : 2);   // red/blue
    grid[i][right] = (i % 2 === 0 ? 2 : 1);  // opposite
  }

  return grid;
}
 