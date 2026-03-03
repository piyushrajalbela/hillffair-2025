'use client'
import styles from './page.module.css'
import { useRef, useEffect } from 'react';

export default function Home() {

  const path = useRef(null);
  let progress = 0;
  let x = 0.5;
  let time = Math.PI / 2;
  let reqId = null;

  useEffect(() => {
    setPath(progress);
    if (path.current) {
      path.current.setAttribute('stroke', 'white');
      path.current.setAttribute('fill', 'none');
      path.current.setAttribute('stroke-linecap', 'round');
      path.current.setAttribute('stroke-width', '2');
    }
    const onResize = () => setPath(progress);
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    }
  }, [])

  const setPath = (progress) => {
    const vw = window.innerWidth;
    const factor = vw <= 480 ? 0.96 : (vw <= 640 ? 0.94 : (vw <= 1024 ? 0.8 : 0.7));
    const width = vw * factor;
    const svg = path.current?.ownerSVGElement;
    const yBase = svg ? svg.clientHeight / 2 : 250;
    path.current.setAttributeNS(null, "d", `M0 ${yBase} Q${width * x} ${yBase + progress}, ${width} ${yBase}`)
  }

  const lerp = (x, y, a) => x * (1 - a) + y * a

  const manageMouseEnter = () => {
    if(reqId){
      cancelAnimationFrame(reqId)
      resetAnimation()
    }
  }

  const manageMouseMove = (e) => {
    const { movementY, clientX } = e;
    const pathBound =  path.current.getBoundingClientRect();
    x = (clientX - pathBound.left) / pathBound.width;
    progress+= movementY
    setPath(progress);
  }

  const manageMouseLeave = () => {
    animateOut();
  }

  const animateOut = () => {
    const newProgress = progress * Math.sin(time);
    progress = lerp(progress, 0, 0.025);
    time+=0.2;
    setPath(newProgress);
    if(Math.abs(progress) > 0.75){
      reqId = requestAnimationFrame(animateOut);
    }
    else{
      resetAnimation();
    }
  }

  const resetAnimation = () => {
    time = Math.PI / 2;
    progress = 0;
  }

  return (
    <div className={styles.container}>
        <div className={styles.body}>
            <div className={styles.line}>
              <div onMouseEnter={() => {manageMouseEnter()}} onMouseMove={(e) => {manageMouseMove(e)}} onMouseLeave={() => {manageMouseLeave()}} className={styles.box}></div>
              <svg>
                <path ref={path}></path>
              </svg>
            </div>

            <div className={styles.description}>
              <p>Smart Development</p>
              <p>Combining unique design and rich technology, we build digital products exactly as they were designed, without shortcuts or simplifications.</p>
            </div>
            <div className={styles.tagsContainer}>
              <p>Areas</p>
              <div className={styles.tags}>
                <p>E-commerce</p>
                <p>Finance</p>
                <p>Education</p>
                <p>Social</p>
                <p>Entertainment</p>
                <p>Medicine</p>
              </div>
            </div>
        </div>
    </div>
  )
}