import { site } from '../../site.config.js'
import { instagramHref, mailtoHref } from '../links.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <p className="footer__brand">{site.brandName}</p>
          <p className="footer__descriptor">{site.descriptor}</p>
        </div>
        <ul className="footer__links">
          <li>
            <a href={mailtoHref}>{site.email}</a>
          </li>
          <li>
            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram (opens in a new tab)"
            >
              {site.instagramUrl.startsWith('[') ? site.instagramUrl : 'Instagram'}
            </a>
          </li>
        </ul>
      </div>
      <p className="footer__legal">
        © {site.copyrightYear} {site.brandName}
      </p>
    </footer>
  )
}
