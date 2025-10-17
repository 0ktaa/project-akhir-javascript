function fibonacci(n) {
  // Basis: jika n = 0 → [0], jika n = 1 → [0, 1]
  if (n === 0) {
    return [0];
  }
  if (n === 1) {
    return [0, 1];
  }

  // Rekursi: bangun deret dari fibonacci(n - 1)
  const prev = fibonacci(n - 1);
  const nextValue = prev[prev.length - 1] + prev[prev.length - 2];
  return [...prev, nextValue];
}

// Jangan hapus kode di bawah ini!
export default fibonacci;
