/** The display face has no rupee sign, so this one is drawn to match it. */
export function Rupee({ amount }: { amount: string }) {
  return (
    <span style={{ whiteSpace: "nowrap" }}>
      <span className="sr-only">₹{amount}</span>
      <span aria-hidden="true">
        <svg
          viewBox="0 0 440 722"
          style={{ display: "inline-block", height: "0.722em", width: "0.44em", marginRight: "0.05em", overflow: "visible" }}
        >
          <path
            d="M14 4L430 0L422 104L330 108C350 136 360 160 364 190L428 188L420 284L358 286C338 356 284 400 212 412L408 716L262 722L44 396L48 312C156 316 214 314 238 286L16 292L20 192L240 190C226 130 180 112 18 116Z"
            fill="currentColor"
          />
        </svg>
        {amount}
      </span>
    </span>
  );
}
