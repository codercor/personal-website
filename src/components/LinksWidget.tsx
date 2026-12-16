import LinkedinVector from '../assets/linkedin.svg'
import GithubVector from '../assets/github.svg'
import MediumVector from '../assets/medium.svg'

export default function LinksWidget() {
  return (
   <div className="flex flex-col fixed md:left-[50px] bottom-0 md:bottom-[100px] md:gap-[24px] z-[3]">
        <a href="https://www.linkedin.com/in/codercor/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <img src={LinkedinVector} alt="LinkedIn" className="md:w-[50px] w-[30px] hover:scale-125 cursor-pointer transition-all"/>
        </a>
        <a href="https://github.com/codercor" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <img src={GithubVector} alt="GitHub" className="md:w-[50px] w-[30px] hover:scale-125 cursor-pointer transition-all"/>
        </a>
        <a href="https://codercor.medium.com" target="_blank" rel="noopener noreferrer" aria-label="Medium">
          <img src={MediumVector} alt="Medium" className="md:w-[50px] w-[30px] hover:scale-125 cursor-pointer transition-all"/>
        </a>
   </div>
  )
}
