import React, { useRef, useState, useEffect, Suspense, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  OrbitControls, 
  Text, 
  useTexture, 
  Stars as DreiStars,  // Rename the Stars import
  Html, 
  Billboard,
  Sparkles,
  useGLTF,
  Trail,
  PointMaterial,
  PerspectiveCamera
} from '@react-three/drei';
import { 
  Vector3, 
  MathUtils, 
  Color, 
  SphereGeometry,
  BufferGeometry,
  Float32BufferAttribute,
  AdditiveBlending
} from 'three';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useSpring, animated, config } from '@react-spring/three';
import _ from 'lodash';

// Skills data - customize these with your own skills
const SKILLS = [
  { 
    name: 'JavaScript', 
    color: '#f0db4f', 
    experience: 5, 
    projects: ['E-commerce Platform', 'Admin Dashboard', 'Interactive Map'],
    proficiency: 5,
    orbitRadius: 5,
    orbitSpeed: 0.1,
    size: 0.8,
    initialDelay: 0.2
  },
  { 
    name: 'React', 
    color: '#61dafb', 
    experience: 4, 
    projects: ['Social Media App', 'Portfolio Website', 'Data Visualization Tool'],
    proficiency: 4,
    orbitRadius: 7,
    orbitSpeed: 0.15,
    size: 0.9,
    initialDelay: 0.4
  },
  { 
    name: 'Node.js', 
    color: '#68a063', 
    experience: 3, 
    projects: ['REST API', 'Payment Gateway', 'Authentication System'],
    proficiency: 3,
    orbitRadius: 9,
    orbitSpeed: 0.12,
    size: 0.8,
    initialDelay: 0.6
  },
  { 
    name: 'Python', 
    color: '#306998', 
    experience: 4, 
    projects: ['Data Analysis Tool', 'Machine Learning Model', 'Web Scraper'],
    proficiency: 4,
    orbitRadius: 11,
    orbitSpeed: 0.08,
    size: 0.9,
    initialDelay: 0.8
  },
  { 
    name: 'GraphQL', 
    color: '#e535ab', 
    experience: 2, 
    projects: ['API Gateway', 'Real-time Dashboard'],
    proficiency: 3,
    orbitRadius: 13,
    orbitSpeed: 0.06,
    size: 0.7,
    initialDelay: 1.0
  },
  { 
    name: 'Three.js', 
    color: '#049ef4', 
    experience: 2, 
    projects: ['3D Product Visualizer', 'Interactive Game'],
    proficiency: 3,
    orbitRadius: 15,
    orbitSpeed: 0.05,
    size: 0.75,
    initialDelay: 1.2
  },
  { 
    name: 'TypeScript', 
    color: '#007acc', 
    experience: 3, 
    projects: ['Enterprise Web App', 'Design System'],
    proficiency: 4,
    orbitRadius: 17,
    orbitSpeed: 0.04,
    size: 0.85,
    initialDelay: 1.4
  }
];

// Main component
export default function GalaxyPortfolio() {
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    // Create audio element
    const audio = new Audio('/api/placeholder/400/320');
    audio.loop = true;
    audio.volume = 0.2;
    audioRef.current = audio;

    // Simulate loading sequence
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => {
      clearTimeout(timer);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    
    if (audioEnabled) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log('Audio playback failed:', e));
    }
    setAudioEnabled(!audioEnabled);
  };

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <>
          <Canvas
            camera={{ position: [0, 5, 30], fov: 60 }}
            dpr={[1, 2]}
            gl={{ antialias: true }}
          >
            <color attach="background" args={['#000814']} />
            <fog attach="fog" args={['#000814', 20, 40]} />
            <ambientLight intensity={0.2} />
            
            <Suspense fallback={<LoadingFallback />}>
              <SceneSetup />
              
              <CentralCore />
              
              <SkillSystem />
              
              <GalaxyParticles />
              
              // Update the Stars usage in your component
              <DreiStars
                radius={100}
                depth={50}
                count={5000}
                factor={4}
                saturation={0}
                fade
                speed={0.5}
              />
              
              <Sparkles
                count={100}
                scale={25}
                size={1}
                speed={0.3}
                color="#ffffff"
              />
              
              <OrbitControls
                enablePan={false}
                enableZoom={true}
                minDistance={10}
                maxDistance={40}
                rotateSpeed={0.5}
                autoRotate
                autoRotateSpeed={0.5}
                dampingFactor={0.05}
                enableDamping
              />
            </Suspense>
          </Canvas>
          
          <InterfaceElements audioEnabled={audioEnabled} toggleAudio={toggleAudio} />
        </>
      )}
    </div>
  );
}

// Loading screen component with animation
function LoadingScreen() {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-black">
      <motion.div
        className="text-4xl font-bold text-white mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Galaxy Portfolio
      </motion.div>
      
      <motion.div 
        className="w-64 h-2 bg-gray-800 rounded-full overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <motion.div 
          className="h-full bg-blue-500"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
      </motion.div>
      
      <motion.div
        className="text-gray-400 mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Initializing galaxy...
      </motion.div>
    </div>
  );
}

// Loading fallback within the canvas
function LoadingFallback() {
  return (
    <Html center>
      <div className="text-white text-xl">Loading 3D environment...</div>
    </Html>
  );
}

// Scene setup with camera animation
function SceneSetup() {
  const { camera } = useThree();
  
  useEffect(() => {
    // Initial camera animation
    camera.position.set(0, 50, 10);
    const startTime = Date.now();
    
    const animateCamera = () => {
      const elapsed = Date.now() - startTime;
      if (elapsed < 5000) {
        const progress = elapsed / 5000;
        camera.position.y = 50 - progress * 45;
        camera.position.z = 10 + progress * 20;
        camera.lookAt(0, 0, 0);
        requestAnimationFrame(animateCamera);
      }
    };
    
    animateCamera();
  }, [camera]);
  
  return null;
}

// UI elements
function InterfaceElements({ audioEnabled, toggleAudio }) {
  return (
    <>
      <motion.div
        className="absolute top-0 left-0 w-full p-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <h1 className="text-3xl font-bold text-white tracking-wider">
          Interactive Galaxy Portfolio
        </h1>
        <p className="text-blue-300 mt-2">Explore my skills in 3D space</p>
      </motion.div>
      
      <motion.div
        className="absolute bottom-4 right-4 flex gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <motion.button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full flex items-center space-x-2"
          onClick={toggleAudio}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="material-icons">
            {audioEnabled ? "volume_up" : "volume_off"}
          </span>
          <span>{audioEnabled ? "Mute Music" : "Play Music"}</span>
        </motion.button>
      </motion.div>
      
      <motion.div
        className="absolute bottom-4 left-4 text-gray-400"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <p>Drag to rotate | Scroll to zoom | Click on skill orbs for details</p>
      </motion.div>
    </>
  );
}

// Galaxy particles for background effect
function GalaxyParticles() {
  const count = 2000;
  const particlesRef = useRef();
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    const color1 = new Color('#61dafb');
    const color2 = new Color('#e535ab');
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Position
      const radius = Math.random() * 50 + 10;
      const spinAngle = radius * 0.05;
      const branchAngle = (i % 3) * Math.PI * 2 / 3;
      
      const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.3 * radius;
      const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.3 * radius;
      const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.3 * radius;
      
      positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
      positions[i3 + 1] = randomY;
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;
      
      // Color
      const mixedColor = color1.clone().lerp(color2, radius / 60);
      colors[i3] = mixedColor.r;
      colors[i3 + 1] = mixedColor.g;
      colors[i3 + 2] = mixedColor.b;
      
      // Size
      sizes[i] = Math.random() * 0.5 + 0.1;
    }
    
    return { positions, colors, sizes };
  }, [count]);
  
  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.getElapsedTime() * 0.02;
    }
  });
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <Float32BufferAttribute
          attach="attributes-position"
          count={particles.positions.length / 3}
          array={particles.positions}
          itemSize={3}
        />
        <Float32BufferAttribute
          attach="attributes-color"
          count={particles.colors.length / 3}
          array={particles.colors}
          itemSize={3}
        />
        <Float32BufferAttribute
          attach="attributes-size"
          count={particles.sizes.length}
          array={particles.sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        sizeAttenuation={true}
        depthWrite={false}
        vertexColors={true}
        transparent
        opacity={0.8}
        blending={AdditiveBlending}
      />
    </points>
  );
}

// Central core with your name/photo
function CentralCore() {
  const coreRef = useRef();
  const glowRef = useRef();
  const ringsRef = useRef();
  
  // Animation with react-spring
  const { scale } = useSpring({
    from: { scale: 0 },
    to: { scale: 1 },
    config: { mass: 1, tension: 80, friction: 20 },
    delay: 1000
  });
  
  const { pulseScale } = useSpring({
    from: { pulseScale: 1 },
    to: async (next) => {
      while (true) {
        await next({ pulseScale: 1.2, config: { duration: 2000 } });
        await next({ pulseScale: 1, config: { duration: 2000 } });
      }
    }
  });
  
  useFrame((state) => {
    const { clock } = state;
    const time = clock.getElapsedTime();
    
    if (coreRef.current) {
      coreRef.current.rotation.y += 0.005;
    }
    
    if (glowRef.current) {
      glowRef.current.material.opacity = Math.sin(time) * 0.1 + 0.3;
    }
    
    if (ringsRef.current) {
      ringsRef.current.rotation.x = Math.sin(time * 0.2) * 0.1;
      ringsRef.current.rotation.y = time * 0.1;
    }
  });
  
  return (
    <group>
      <animated.group scale={scale.to(s => [s, s, s])}>
        <mesh ref={coreRef}>
          <sphereGeometry args={[2, 64, 64]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#4090ff"
            emissiveIntensity={2}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
        
        <Text
          position={[0, 0, 0]}
          fontSize={1}
          color="white"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor="#000000"
          maxWidth={2}
          textAlign="center"
        >
          YOUR NAME
        </Text>
        
        <animated.mesh
          ref={glowRef}
          scale={pulseScale.to(s => [s * 2.5, s * 2.5, s * 2.5])}
        >
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial
            color="#4090ff"
            transparent={true}
            opacity={0.3}
            depthWrite={false}
          />
        </animated.mesh>
        
        <group ref={ringsRef}>
          <RingEffect />
        </group>
        
        <pointLight position={[0, 0, 0]} intensity={5} color="#4090ff" distance={20} />
      </animated.group>
    </group>
  );
}

// Ring effect for the central core
function RingEffect() {
  const mesh1 = useRef();
  const mesh2 = useRef();
  
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    
    if (mesh1.current) {
      mesh1.current.rotation.x = Math.PI / 2;
      mesh1.current.rotation.z = t * 0.3;
    }
    
    if (mesh2.current) {
      mesh2.current.rotation.x = Math.PI / 3;
      mesh2.current.rotation.z = -t * 0.2;
    }
  });
  
  return (
    <>
      <mesh ref={mesh1}>
        <ringGeometry args={[3, 3.3, 64]} />
        <meshBasicMaterial
          color="#4090ff"
          transparent
          opacity={0.5}
          side={2}
        />
      </mesh>
      
      <mesh ref={mesh2}>
        <ringGeometry args={[4, 4.2, 64]} />
        <meshBasicMaterial
          color="#61dafb"
          transparent
          opacity={0.3}
          side={2}
        />
      </mesh>
    </>
  );
}

// Skill system with orbiting skill orbs
function SkillSystem() {
  const [selectedSkill, setSelectedSkill] = useState(null);
  
  const handleSkillClick = (skill) => {
    setSelectedSkill(selectedSkill === skill ? null : skill);
  };
  
  return (
    <group>
      {SKILLS.map((skill, index) => (
        <SkillOrb 
          key={skill.name}
          skill={skill} 
          index={index}
          onClick={() => handleSkillClick(skill)} 
          isSelected={selectedSkill === skill}
        />
      ))}
      
      <AnimatePresence>
        {selectedSkill && (
          <SkillModal skill={selectedSkill} onClose={() => setSelectedSkill(null)} />
        )}
      </AnimatePresence>
    </group>
  );
}

// Individual skill orb component with animations
function SkillOrb({ skill, index, onClick, isSelected }) {
  const ref = useRef();
  const trailRef = useRef();
  const { camera } = useThree();
  
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [position] = useState(() => new Vector3());
  
  // Spring animations
  const { scale } = useSpring({
    scale: hovered ? 1.2 : 1,
    config: config.wobbly
  });
  
  const { orbScale } = useSpring({
    from: { orbScale: 0 },
    to: { orbScale: 1 },
    delay: skill.initialDelay * 1000,
    config: { mass: 2, tension: 180, friction: 30 },
    onRest: () => setVisible(true)
  });
  
  // Base orbit calculations
  const orbitalOffset = index * (Math.PI / (SKILLS.length / 2));
  const yOffset = Math.sin(index * 0.7) * 3;  // Add variance to y-axis
  
  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    
    // Calculate orbital position with slight randomization
    const angle = time * skill.orbitSpeed + orbitalOffset;
    position.set(
      Math.cos(angle) * skill.orbitRadius,
      yOffset + Math.sin(time * 0.5) * 0.5, // Add gentle bobbing motion
      Math.sin(angle) * skill.orbitRadius
    );
    
    ref.current.position.copy(position);
    
    // Rotation
    ref.current.rotation.y += 0.01;
    ref.current.rotation.x += 0.005;
  });

  const color = new Color(skill.color);

  return (
    <animated.group visible={visible}>
      <Trail
        width={0.5}
        color={new Color(skill.color).multiplyScalar(0.5)}
        length={20}
        decay={1}
        attenuation={(width) => width}
        target={null}
      >
        <animated.group
          ref={ref}
          onClick={onClick}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={orbScale.to(s => [s * skill.size, s * skill.size, s * skill.size])}
        >
          <animated.mesh scale={scale.to(s => [s, s, s])} castShadow>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial
              color={skill.color}
              emissive={skill.color}
              emissiveIntensity={hovered ? 2 : 1}
              roughness={0.3}
              metalness={0.7}
            />
          </animated.mesh>
          
          {/* Glow effect */}
          <animated.mesh scale={scale.to(s => [s * 1.2, s * 1.2, s * 1.2])}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshBasicMaterial
              color={skill.color}
              transparent={true}
              opacity={0.15}
              depthWrite={false}
            />
          </animated.mesh>
          
          {/* Show name on hover */}
          {hovered && (
            <Billboard
              follow={true}
              lockX={false}
              lockY={false}
              lockZ={false}
            >
              <Text
                position={[0, 1.5, 0]}
                fontSize={0.5}
                color="white"
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.05}
                outlineColor="#000000"
              >
                {skill.name}
              </Text>
            </Billboard>
          )}
        </animated.group>
      </Trail>
    </animated.group>
  );
}

// Modal component for skill details with enhanced animations
function SkillModal({ skill, onClose }) {
  const { camera } = useThree();
  const modalRef = useRef();
  const controls = useAnimation();
  
  useEffect(() => {
    controls.start({
      scale: [0, 1.2, 1],
      transition: { duration: 0.6, times: [0, 0.8, 1] }
    });
  }, [controls]);
  
  useFrame(() => {
    if (modalRef.current) {
      // Make modal face camera
      modalRef.current.lookAt(camera.position);
    }
  });
  
  // Generate star rating based on proficiency
  const renderStars = () => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span key={i} style={{ color: i < skill.proficiency ? '#FFD700' : '#555555' }}>
          ★
        </span>
      );
    }
    return stars;
  };

  // Staggered animations for modal content
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <group ref={modalRef} position={[0, 0, 0]}>
      <Html
        transform
        distanceFactor={10}
        position={[0, 0, 0]}
        style={{
          width: '300px',
          height: 'auto',
          pointerEvents: 'auto'
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateX: 30 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.8, rotateX: -30 }}
          transition={{ type: 'spring', damping: 15 }}
          className="bg-gray-900 bg-opacity-90 p-6 rounded-lg shadow-lg border border-gray-700"
          style={{ 
            color: '#ffffff',
            backdropFilter: 'blur(10px)',
            boxShadow: `0 0 20px ${skill.color}50`
          }}
        >
          <motion.div
            className="flex justify-between items-center mb-4"
            variants={itemVariants}
          >
            <h3 className="text-xl font-bold" style={{ color: skill.color }}>{skill.name}</h3>
            <motion.button 
              onClick={onClose}
              className="text-gray-400 hover:text-white"
              whileHover={{ scale: 1.2, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              ✕
            </motion.button>
          </motion.div>
          
          <motion.div 
            className="mb-6"
            variants={itemVariants}
          >
            <motion.div 
              className="w-20 h-20 mx-auto mb-3 flex items-center justify-center rounded-full" 
              style={{ backgroundColor: `${skill.color}30`, boxShadow: `0 0 15px ${skill.color}80` }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="text-4xl" style={{ color: skill.color }}>{skill.name.charAt(0)}</div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="mb-4 border-t border-b border-gray-700 py-3"
            variants={itemVariants}
          >
            <motion.p 
              className="text-sm text-gray-300"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Experience: {skill.experience} years
            </motion.p>
            <motion.div 
              className="text-lg mt-2"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {renderStars()}
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="mb-3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h4 
              className="text-sm font-semibold text-gray-300 mb-2"
              variants={itemVariants}
            >
              Projects:
            </motion.h4>
            <motion.ul className="space-y-2">
              {skill.projects.map((project, idx) => (
                <motion.li 
                  key={idx} 
                  className="flex items-center text-gray-400 text-sm"
                  variants={itemVariants}
                  whileHover={{ x: 5, color: '#ffffff' }}
                >
                  <span className="mr-2">→</span> {project}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
          
          <motion.div
            className="mt-4 pt-3 border-t border-gray-700 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <motion.button
              className="px-4 py-2 rounded-full text-sm"
              style={{ backgroundColor: skill.color, color: '#000' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Details
            </motion.button>
          </motion.div>
        </motion.div>
      </Html>
    </group>
  );
}