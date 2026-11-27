// Static scenery (moon, far hills, dead trees). Decoration with no data: it never animates.
// The only movement is the pointer camera shift, which is listed in the mapping table (.kiro/steering/product.md).
export function Scenery() {
  return (
    <div className="scenery" aria-hidden="true">
      <div className="moon" />
      <svg className="bg-far" viewBox="0 0 1000 200" preserveAspectRatio="none">
        <path d="M0 200 V120 Q90 70 190 112 T380 100 T580 120 T780 90 T1000 118 V200 Z" />
      </svg>
      <svg className="bg-mid" viewBox="0 0 1000 200" preserveAspectRatio="none">
        <path d="M0 200 V150 Q120 118 260 146 T520 140 T760 150 T1000 136 V200 Z" />
        <g className="trees">
          <path d="M120 150 V96 M120 116 L100 98 M120 108 L140 88 M120 126 L104 116" />
          <path d="M860 142 V84 M860 106 L880 90 M860 118 L842 102 M860 96 L874 78" />
        </g>
      </svg>
    </div>
  );
}
