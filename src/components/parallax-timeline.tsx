import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { TimelineItem } from "@/types";

interface ParallaxTimelineProps {
  items: TimelineItem[];
}

const ParallaxTimeline: React.FC<ParallaxTimelineProps> = ({ items }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <div className="relative py-20" ref={containerRef}>
      {/* Timeline line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-700">
        <motion.div 
          className="absolute top-0 w-full bg-primary"
          style={{ 
            height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]),
            opacity: useTransform(scrollYProgress, [0, 0.2], [0, 1]) 
          }}
        />
      </div>

      {/* Timeline items */}
      <div className="relative">
        {items.map((item, index) => (
          <TimelineEntry 
            key={item.id} 
            item={item} 
            index={index} 
            progress={scrollYProgress} 
          />
        ))}
      </div>
    </div>
  );
};

interface TimelineEntryProps {
  item: TimelineItem;
  index: number;
  progress: any;
}

const TimelineEntry: React.FC<TimelineEntryProps> = ({ item, index, progress }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isEven = index % 2 === 0;
  
  // Create parallax effect for each item
  const y = useTransform(
    progress,
    [0, 1],
    [100, -100]
  );
  
  const opacity = useTransform(
    progress,
    [0, 0.1 * (index + 1), 0.3 * (index + 1), 1],
    [0, 0, 1, 1]
  );

  return (
    <motion.div 
      ref={ref}
      className={`flex items-center mb-20 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
      style={{ opacity }}
    >
      {/* Timeline dot */}
      <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center">
        <motion.div 
          className="w-6 h-6 rounded-full bg-primary border-4 border-background"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 * index }}
        />
      </div>

      {/* Content */}
      <motion.div 
        className={`w-5/12 ${isEven ? 'pr-16 text-right' : 'pl-16 text-left'}`}
        style={{ y }}
      >
        <motion.div
          className="bg-gray-900/60 backdrop-blur-sm p-6 rounded-xl border border-gray-800 shadow-xl hover:shadow-primary/20 transition-all"
          whileHover={{ scale: 1.03 }}
        >
          <div className="flex items-center mb-2 space-x-2">
            <span className="text-sm text-gray-400 font-mono">{item.period}</span>
            <span className="px-2 py-1 text-xs rounded bg-primary/20 text-primary">{item.company}</span>
          </div>
          <h3 className="text-xl font-bold mb-2">{item.title}</h3>
          <p className="text-gray-400">{item.description}</p>
        </motion.div>
      </motion.div>

      {/* Empty space for the other side */}
      <div className="w-5/12" />
    </motion.div>
  );
};

export default ParallaxTimeline;