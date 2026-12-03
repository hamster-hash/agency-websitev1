// Renders the final value as plain text (so it's correct with no JS,
// for screen readers and for search engines). Motion.jsx counts it
// up from `from` when it scrolls into view.
export default function Counter({ value, from = 0, decimals = 0, prefix = '', suffix = '' }) {
  const text = `${prefix}${Number(value).toFixed(decimals)}${suffix}`
  return (
    <b
      data-count={value}
      data-from={from}
      data-decimals={decimals}
      data-prefix={prefix}
      data-suffix={suffix}
    >
      {text}
    </b>
  )
}
