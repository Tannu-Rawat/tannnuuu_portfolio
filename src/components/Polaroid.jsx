import { motion } from 'framer-motion';

export default function Polaroid({ src, caption, rotate = -4, size = 'md' }) {
  return (
    <motion.div
      className={`polaroid polaroid--${size}`}
      style={{ '--r': `${rotate}deg` }}
      whileHover={{ rotate: 0, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 200, damping: 14 }}
    >
      <div className="polaroid__photo">
        {src ? (
          <img src={src} alt={caption || 'photo'} />
        ) : (
          <div className="polaroid__placeholder">
            <span>📷</span>
            <small>add a photo</small>
          </div>
        )}
      </div>
      {caption && <div className="polaroid__caption">{caption}</div>}
    </motion.div>
  );
}
