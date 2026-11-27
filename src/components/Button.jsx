export default function Button({ href, variant = 'solid', children }) {
  return (
    <a className={`button button--${variant}`} href={href}>
      {children}
    </a>
  )
}
