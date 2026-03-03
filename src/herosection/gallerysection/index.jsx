import styles from './styles.module.css';
import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';

export default function Index() {
    
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end']
    })

    const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
    const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
    const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6]);
    const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8]);
    const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9]);

    const pictures = [
        { src: '/galler/h1.jpg', scale: scale4 },
        { src: '/galler/h2.jpg', scale: scale5 },
        { src: '/galler/h3.jpg', scale: scale6 },
        { src: '/galler/h4.jpg', scale: scale5 },
        { src: '/galler/h5.jpg', scale: scale6 },
        { src: '/galler/h6.jpg', scale: scale8 },
        { src: '/galler/h7.jpg', scale: scale9 } 
    ]

    return (
        <div ref={container} className={styles.container}>
            <div className={styles.sticky}>
                {pictures.map(({ src, scale }, index) => (
                    <motion.div key={index} style={{ scale }} className={styles.el}>
                        <div className={styles.imageContainer}>
                            <img src={src} alt="image" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}