import { site } from '../../site.config.js'

export default function Header() {
  return (
    <header className="header">
      <div className="header__identity">
        <span className="header__brand">{site.brandName}</span>
        <span className="header__descriptor">{site.descriptor}</span>
      </div>
      <p className="header__status">Coming Soon</p>
    </header>
  )
}
