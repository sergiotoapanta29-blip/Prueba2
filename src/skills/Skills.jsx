import './Skills.css'
import skill from '../assets/skill.svg'

const Skills = () => {
    return (
        <section className='skills' id='sk'>
            <div className='skill__content'>
                <h2 className='skills__title'>Skills</h2>
                <ul className='skill_list'>
                    <li>Problem-solving</li>
                    <li>Teamwork</li>
                    <li>Effective communication</li>
                    <li>Adaptability</li>
                    <li>Time management</li>
                    <li>Proactivity</li>
                </ul>
            </div>
            
            <figure className='skill__img'>
                <img src={skill} className='skill__imagen' alt="skill" />
            </figure>

        </section>
    )
}

export default Skills
