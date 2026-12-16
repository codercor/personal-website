import AvatarImage from '../assets/avatar.png'
import { motion } from 'framer-motion'

function ProjectLinks() {
    return (
        <div className='mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] font-codaCaption text-white/90'>
            <a href="https://github.com/codercor/difftorule" target="_blank" rel="noopener noreferrer" className='text-gold underline'>DiffToRule (GitHub)</a>
            <a href="https://codercor.github.io/difftorule/" target="_blank" rel="noopener noreferrer" className='text-gold underline'>DiffToRule Workbench</a>
            <a href="https://github.com/codercor/takhrij" target="_blank" rel="noopener noreferrer" className='text-gold underline'>takhrij (GitHub)</a>
            <a href="https://codercor.github.io/takhrij/" target="_blank" rel="noopener noreferrer" className='text-gold underline'>takhrij Demo</a>
        </div>
    )
}

export default function About() {
    return <> <div
        className='md:min-h-[140px] md:hidden block  min-h-[80px] w-full mx-auto relative'
    >
        <motion.div
            initial={{ 
                borderRadius: 0,

             }}
            animate={{
                borderRadius: 10,

                 }}
            transition={{
                duration: 1,
                type: "spring",
                stiffness: 100,
                repeat: Infinity,
                repeatType: "mirror",
            }}
        
        className="w-full bg-gray min-h-[55px] items-center flex flex-col gap-3 pb-4">
            <div className="w-[80px] z-[2] bg-grayMatte rounded-full 
            animate-bounce
            hover:animate-spin
            border-[10px] border-green">
                <img src={AvatarImage} alt="Mustafa Cor" />
            </div>
            <span className='text-white absolute top-1 left-0 font-codaCaption'>01.</span>
            <p className='text-white font-coda text-[20px]'>Hi, I'm</p>
            <p className='text-white font-codaCaption text-[24px] md:text-[64px] z-[2]'>Mustafa Cor</p>
            <p className='text-white opacity-[0.75] font-codaCaption text-[12px]'>Data &amp; AI Engineer at Siemens</p>
            <p className='text-white font-codaCaption text-[12px] text-center px-3'>
                Building governed supply chain data products (Snowflake, dbt, SAP IBP) and open-source deterministic AI tooling.
            </p>
            <ProjectLinks />
        </motion.div>

    </div >

        <div className='hidden md:block   min-w-full  min-h-[140px] mx-auto'>
            <div className='relative h-full max-w-[80vw] md:max-w-[600px] mx-auto pl-[50px]'>
                <div className="absolute rounded-md bg-gray w-full h-[80px] md:h-[140px] left-0 top-0"> </div>
                <span className='text-white absolute top-[-30px] left-0 font-codaCaption'>01.</span>
                <img className='md:w-[140px] hover:animate-spin md:h-[140px] h-[80px] absolute trans right-[-30px] md:right-[-70px] border-[10px] border-green rounded-full bg-grayMatte' src={AvatarImage} alt="Mustafa Cor" />
                <div className='pt-[56px]'>
                    <p className='text-white font-coda text-[24px]'>Hi, I'm</p>
                    <h1 className='text-white font-codaCaption text-[24px] md:text-[64px] z-[2]'>Mustafa Cor</h1>
                    <p className='text-white opacity-[0.75] font-codaCaption text-[12px]'>Data &amp; AI Engineer at Siemens</p>
                    <p className='text-white font-codaCaption text-[12px]'>
                        Building governed supply chain data products (Snowflake, dbt, SAP IBP) and open-source deterministic AI tooling.
                    </p>
                    <ProjectLinks />
                </div>
            </div>
        </div>

    </>
}
