/**
 * Sima szöveggé alakítja a tartalom-jelöléseket, ahol nincs KaTeX-render
 * (TOC, tétellista-címek, kezdőlap). Eltávolítja a `$...$`, `**...**` és
 * `[[...]]` jelölést, a gyakori LaTeX-parancsokat olvasható unicode-ra hozza,
 * az alsóindexeket (`C_6`, `K_{3,3}`) pedig unicode alsóindexre.
 */
export function stripMarkup(s: string): string {
  const subscriptDigits = "₀₁₂₃₄₅₆₇₈₉";
  const toSubscript = (value: string) =>
    value.replace(/\d/g, (d) => subscriptDigits[Number(d)]);

  return s
    .replace(/\$([^$]+)\$/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, k, d) => d ?? k)
    .replace(/\\lambda/g, "λ")
    .replace(/\\kappa/g, "κ")
    .replace(/\\varrho/g, "ϱ")
    .replace(/\\rho/g, "ρ")
    .replace(/\\nu/g, "ν")
    .replace(/\\tau/g, "τ")
    .replace(/\\alpha/g, "α")
    .replace(/\\chi/g, "χ")
    .replace(/\\omega/g, "ω")
    .replace(/\\Delta/g, "Δ")
    .replace(/_\{([^}]+)\}/g, (_, value) => toSubscript(value))
    .replace(/_(\d)/g, (_, d) => subscriptDigits[Number(d)]);
}
