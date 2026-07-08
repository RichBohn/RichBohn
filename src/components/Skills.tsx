import { skillGroups } from '../data'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <h2 className="section__title">
        <span className="section__num">02.</span> Skills
      </h2>
      <div className="skills">
        {skillGroups.map((group) => (
          <div className="skills__group" key={group.category}>
            <h3 className="skills__category">{group.category}</h3>
            <ul className="skills__list">
              {group.items.map((item) => (
                <li key={item} className="skills__item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
