
import { useScroll, useTransform, motion } from 'motion/react';
import './global.css'
import { useEffect, useRef } from 'react';

export default function Home() {

  const container = useRef();
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start']
  })

  // Debug scroll progress
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      console.log('Scroll progress:', latest);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <main className="overflow-x-hidden" style={{width:"100%", minHeight: "100vh"}}>
      <div ref={container} style={{height: "0.1vh", marginTop: "48vh"}}>
        <Slide src={"/img1.jpg"} direction={'left'} left={"-40%"} progress={scrollYProgress}/>
        <Slide src={"/img2.jpg"} direction={'right'} left={"-25%"} progress={scrollYProgress}/>
        <Slide src={"/img3.jpg"} direction={'left'}  left={"-75%"} progress={scrollYProgress}/> <Slide src={"/img1.jpg"} direction={'left'} left={"-40%"} progress={scrollYProgress}/>
        <Slide src={"/img2.jpg"} direction={'right'} left={"-25%"} progress={scrollYProgress}/>
        <Slide src={"/img3.jpg"} direction={'left'}  left={"-75%"} progress={scrollYProgress}/>
      </div>
    </main>
  );
}

const Slide = (props) => {
  const direction = props.direction == 'left' ? -1 : 1;
  const translateX = useTransform(props.progress, [0, 1], [150 * direction, -150 * direction])
  return (
    <motion.div style={{x: translateX, left: props.left, marginTop: '4vh'}} className="relative flex whitespace-nowrap">
      <Phrase src={props.src}/>
      <Phrase src={props.src}/>
      <Phrase src={props.src}/>
    </motion.div>
  )
}

const Phrase = ({src}) => {

  return (
    <div className={'px-5 flex gap-5 items-center'}>
      <p className='text-[4vw]' style={{ fontFamily: 'ChettaVissto', color: '#f6efefff' }}>HILLFAIR 2025 | ASTITVA : ROOTS BEYOND MIRAGE |</p>
      <span className="relative h-[4.2vw] w-[9vw] rounded-[9999px] overflow-hidden">
        <img style={{objectFit: "cover", width: "100%", height: "100%"}} src={src} alt="image" />
      </span>
    </div>
  )
}
