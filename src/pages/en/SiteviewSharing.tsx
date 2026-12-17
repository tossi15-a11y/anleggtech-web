import { Link } from 'react-router-dom'
import { SV_EN_PATH } from '../../lib/siteview360'

export default function SiteviewSharing() {
  return (
    <ul>
      <li>
        <strong>On site.</strong> Share a QR code with someone on the same Wi‑Fi.
        The tour opens in their browser.
      </li>
      <li>
        <strong>For your records.</strong> The free PDF includes notes and available
        coordinates. Pro adds photos, views from 360° footage and a sketch of the route when GPS is available.
      </li>
      <li>
        <strong>Remote review (Pro).</strong> Anyone with the temporary link can view the
        whole project while the app is open and sharing is active. Check the images and
        client-facing notes before you share.
      </li>
      <li>
        <strong>Handover (Pro).</strong> Export the interactive tour as HTML, like our{' '}
        <Link to={`${SV_EN_PATH}#demo`}>demo tour</Link>, or create a folder with the
        tour, PDF and instructions. The client can open the tour locally.
      </li>
    </ul>
  )
}
