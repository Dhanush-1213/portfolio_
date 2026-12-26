export function FoldingGrid({ size = 22 }: { size?: number }) {
  return (
    <span
      className="folding-grid"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className="fold-slot fold-tl"><span className="fold-tile" /></span>
      <span className="fold-slot fold-tr"><span className="fold-tile" /></span>
      <span className="fold-slot fold-bl"><span className="fold-tile" /></span>
      <span className="fold-slot fold-br"><span className="fold-tile" /></span>
    </span>
  )
}
