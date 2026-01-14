import { motion } from 'framer-motion';
import { TimelineItem as TimelineItemType } from '@/types';

interface TimelineItemProps {
  item: TimelineItemType;
  isActive: boolean;
  onDotClick: (id: number) => void;
  delay: number;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ item, isActive, onDotClick, delay }) => {
  return (
    <motion.div 
      className="mb-12 timeline-item"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
    >
      <motion.div 
        className={`absolute left-0 transform -translate-x-1/2 w-4 h-4 rounded-full border-2 border-primary bg-background timeline-dot cursor-pointer ${isActive ? 'animate-ping' : ''}`}
        onClick={() => onDotClick(item.id)}
        whileHover={{ scale: 1.5 }}
        whileTap={{ scale: 0.9 }}
      />
      <motion.div 
        className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-lg border border-gray-800"
        whileHover={{ x: 5 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <div className="flex justify-between items-start mb-2">
          <h4 className="text-lg font-bold">{item.title}</h4>
          <span className="text-sm text-muted-foreground">{item.period}</span>
        </div>
        <h5 className="text-primary mb-3">{item.company}</h5>
        <p className="text-gray-300">{item.description}</p>
      </motion.div>
    </motion.div>
  );
};

export default TimelineItem;
