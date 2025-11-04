import { motion } from 'framer-motion';

const SectionDivider = ({ variant = 'default' }) => {
  return (
    <div className={`section-divider ${variant}`}>
      <motion.svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        className="thunder-divider"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.path
          d="M600,10 L620,40 L605,40 L625,70 L595,45 L610,45 L590,15 Z"
          fill="#efab00"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />
        <motion.line
          x1="0"
          y1="40"
          x2="580"
          y2="40"
          stroke="#efab00"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />
        <motion.line
          x1="620"
          y1="40"
          x2="1200"
          y2="40"
          stroke="#efab00"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />
      </motion.svg>
    </div>
  );
};

export default SectionDivider;
