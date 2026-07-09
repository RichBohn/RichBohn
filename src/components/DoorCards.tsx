import { Link } from 'react-router-dom'

export default function DoorCards() {
  return (
    <div className="doors">
      <Link to="/for-developers" className="door">
        <span className="door__label">I'm a software developer</span>
        <span className="door__desc">
          Get your CRM understood by buyers who need plain English, not feature lists.
        </span>
      </Link>
      <Link to="/for-executives" className="door">
        <span className="door__label">I'm choosing a CRM</span>
        <span className="door__desc">
          Cut through 15,000 solutions and find tools tied to real sales problems.
        </span>
      </Link>
    </div>
  )
}
