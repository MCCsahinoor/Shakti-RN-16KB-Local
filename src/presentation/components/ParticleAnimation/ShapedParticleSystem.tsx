import React, {useEffect, useRef, useState, useCallback} from 'react';
import {View, Animated, Dimensions, StyleSheet} from 'react-native';
import {Colors} from '../../theme/theme';

const {width, height} = Dimensions.get('window');

// Move these outside component to prevent recreation
const shapes: ShapedParticle['shape'][] = ['hexagon', 'circle'];
const animationTypes: ShapedParticle['animationType'][] = [
  'float',
  'pulse',
  'spiral',
  'wave',
  'flip',
  'orbit',
];

interface ShapedParticle {
  id: number;
  animatedX: Animated.Value;
  animatedY: Animated.Value;
  animatedOpacity: Animated.Value;
  animatedScale: Animated.Value;
  animatedRotation: Animated.Value;
  size: number;
  color: string;
  velocityX: number;
  velocityY: number;
  x: number;
  y: number;
  life: number;
  maxLife: number;
  shape: 'hexagon' | 'circle';
  animationType: 'float' | 'pulse' | 'spiral' | 'wave' | 'flip' | 'orbit';
  rotationSpeed: number;
  pulsePhase: number;
}

interface ShapedParticleSystemProps {
  particleCount?: number;
  colors?: string[];
  speed?: number;
}

const ShapedParticleSystem: React.FC<ShapedParticleSystemProps> = ({
  particleCount = 12,
  colors = [
    Colors.full_white + '70',
    Colors.full_white + '60',
    Colors.full_white + '50',
    Colors.full_white + '40',
    Colors.full_white + '30',
  ],
  speed = 0.5,
}) => {
  const [particles, setParticles] = useState<ShapedParticle[]>([]);
  const animationRef = useRef<number | null>(null);
  const particleIdRef = useRef(0);

  // Particles will appear behind content with negative z-index

  // Create a single particle
  const createParticle = useCallback((): ShapedParticle => {
    // Spawn from all edges since particles are now behind content
    const startSide = Math.floor(Math.random() * 4); // 0: top, 1: right, 2: bottom, 3: left
    let startX, startY, velocityX, velocityY;
    switch (startSide) {
      case 0: // Top
        startX = Math.random() * width;
        startY = -20;
        velocityX = (Math.random() - 0.5) * speed;
        velocityY = Math.random() * speed + 0.5;
        break;
      case 1: // Right
        startX = width + 20;
        startY = Math.random() * height;
        velocityX = -(Math.random() * speed + 0.5);
        velocityY = (Math.random() - 0.5) * speed;
        break;
      case 2: // Bottom
        startX = Math.random() * width;
        startY = height + 20;
        velocityX = (Math.random() - 0.5) * speed;
        velocityY = -(Math.random() * speed + 0.5);
        break;
      default: // Left
        startX = -20;
        startY = Math.random() * height;
        velocityX = Math.random() * speed + 0.5;
        velocityY = (Math.random() - 0.5) * speed;
        break;
    }
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const animationType =
      animationTypes[Math.floor(Math.random() * animationTypes.length)];
    const particle: ShapedParticle = {
      id: particleIdRef.current++,
      animatedX: new Animated.Value(startX),
      animatedY: new Animated.Value(startY),
      animatedOpacity: new Animated.Value(0.8),
      animatedScale: new Animated.Value(0.9),
      animatedRotation: new Animated.Value(0),
      size: 6 + Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      velocityX,
      velocityY,
      x: startX,
      y: startY,
      life: 0,
      maxLife: 4000 + Math.random() * 6000,
      shape,
      animationType,
      rotationSpeed: 0.01 + Math.random() * 0.03,
      pulsePhase: Math.random() * Math.PI * 2,
    };
    // Fast entrance animation - show immediately
    Animated.parallel([
      Animated.timing(particle.animatedOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(particle.animatedScale, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();
    // Start specific animation type
    startParticleAnimation(particle);
    return particle;
  }, [colors, speed]);

  // Start specific animation for particle
  const startParticleAnimation = (particle: ShapedParticle) => {
    switch (particle.animationType) {
      case 'pulse':
        const pulseAnimation = () => {
          Animated.sequence([
            Animated.timing(particle.animatedScale, {
              toValue: 1.4,
              duration: 1200,
              useNativeDriver: false,
            }),
            Animated.timing(particle.animatedScale, {
              toValue: 0.6,
              duration: 1200,
              useNativeDriver: false,
            }),
          ]).start(() => {
            if (particle.life < particle.maxLife) {
              pulseAnimation();
            }
          });
        };
        pulseAnimation();
        break;

      case 'wave':
        const waveAnimation = () => {
          Animated.sequence([
            Animated.timing(particle.animatedScale, {
              toValue: 1.2,
              duration: 800,
              useNativeDriver: false,
            }),
            Animated.timing(particle.animatedRotation, {
              toValue: 0.5,
              duration: 1600,
              useNativeDriver: false,
            }),
            Animated.timing(particle.animatedScale, {
              toValue: 0.8,
              duration: 800,
              useNativeDriver: false,
            }),
            Animated.timing(particle.animatedRotation, {
              toValue: 1,
              duration: 1600,
              useNativeDriver: false,
            }),
          ]).start(() => {
            if (particle.life < particle.maxLife) {
              waveAnimation();
            }
          });
        };
        waveAnimation();
        break;
      case 'flip':
        const flipAnimation = () => {
          Animated.sequence([
            Animated.timing(particle.animatedScale, {
              toValue: 0,
              duration: 400,
              useNativeDriver: false,
            }),
            Animated.timing(particle.animatedScale, {
              toValue: 1.3,
              duration: 400,
              useNativeDriver: false,
            }),
            Animated.timing(particle.animatedScale, {
              toValue: 1,
              duration: 200,
              useNativeDriver: false,
            }),
            Animated.delay(3000),
          ]).start(() => {
            if (particle.life < particle.maxLife) {
              flipAnimation();
            }
          });
        };
        flipAnimation();
        break;

      case 'spiral':
      case 'orbit':
        // These animations will be handled in the main animation loop
        break;

      default: // float
        const floatAnimation = () => {
          Animated.sequence([
            Animated.timing(particle.animatedScale, {
              toValue: 1.1,
              duration: 2000 + Math.random() * 1000,
              useNativeDriver: false,
            }),
            Animated.timing(particle.animatedScale, {
              toValue: 0.9,
              duration: 2000 + Math.random() * 1000,
              useNativeDriver: false,
            }),
          ]).start(() => {
            if (particle.life < particle.maxLife) {
              floatAnimation();
            }
          });
        };
        floatAnimation();
        break;
    }
  };

  // Initialize particles immediately
  useEffect(() => {
    const initialParticles: ShapedParticle[] = [];
    // Create all particles immediately without delay
    for (let i = 0; i < particleCount; i++) {
      const particle = createParticle();
      initialParticles.push(particle);
    }
    // Set all particles at once
    setParticles(initialParticles);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [particleCount, createParticle]);

  // Animation loop - starts immediately
  useEffect(() => {
    if (particles.length === 0) return; // Wait for particles to be initialized

    const animate = () => {
      setParticles(prevParticles => {
        const updatedParticles = prevParticles
          .map(particle => {
            // Update position based on animation type
            if (particle.animationType === 'spiral') {
              const time = particle.life * 0.001;
              particle.velocityX = Math.cos(time * 2) * 0.6;
              particle.velocityY = Math.sin(time * 2) * 0.6;
            } else if (particle.animationType === 'orbit') {
              const time = particle.life * 0.0005;
              const centerX = width / 2;
              const centerY = height * 0.7; // Orbit around lower center
              const radius = 80;
              particle.x = centerX + Math.cos(time) * radius;
              particle.y = centerY + Math.sin(time) * radius * 0.5;
            }
            // Update position
            particle.x += particle.velocityX;
            particle.y += particle.velocityY;
            particle.life += 16;
            // Particles can move freely since they're behind content
            // Update animated values
            particle.animatedX.setValue(particle.x);
            particle.animatedY.setValue(particle.y);
            // Fade out near end of life
            const lifeRatio = particle.life / particle.maxLife;
            if (lifeRatio > 0.8) {
              const fadeOpacity = 1 - (lifeRatio - 0.8) / 0.2;
              particle.animatedOpacity.setValue(Math.max(0, fadeOpacity));
            }
            return particle;
          })
          .filter(particle => {
            const isAlive = particle.life < particle.maxLife;
            const isOnScreen =
              particle.x > -50 &&
              particle.x < width + 50 &&
              particle.y > -50 &&
              particle.y < height + 50;

            if (!isAlive || !isOnScreen) {
              // Clean up animations
              particle.animatedX.stopAnimation();
              particle.animatedY.stopAnimation();
              particle.animatedOpacity.stopAnimation();
              particle.animatedScale.stopAnimation();
              particle.animatedRotation.stopAnimation();
              return false;
            }
            return true;
          });
        // Add new particles to maintain count
        const newParticles = [...updatedParticles];
        while (newParticles.length < particleCount) {
          newParticles.push(createParticle());
        }

        return newParticles;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [particleCount, createParticle]);

  // Render particle based on shape
  const renderParticle = (particle: ShapedParticle) => {
    const rotationInterpolate = particle.animatedRotation.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg'],
    });

    const baseStyle = {
      left: particle.animatedX,
      top: particle.animatedY,
      opacity: particle.animatedOpacity,
      transform: [
        {scale: particle.animatedScale},
        {rotate: rotationInterpolate},
      ],
    };

    const renderShape = () => {
      switch (particle.shape) {
        case 'hexagon':
          return (
            <Animated.View
              style={[
                styles.hexagon,
                baseStyle,
                {
                  width: particle.size,
                  height: particle.size,
                  backgroundColor: particle.color,
                  borderRadius: particle.size * 0.2,
                },
              ]}
            />
          );
        default: // circle
          return (
            <Animated.View
              style={[
                styles.circle,
                baseStyle,
                {
                  width: particle.size,
                  height: particle.size,
                  backgroundColor: particle.color,
                  borderRadius: particle.size / 2,
                },
              ]}
            />
          );
      }
    };

    return <View key={particle.id}>{renderShape()}</View>;
  };

  return (
    <View style={styles.container} pointerEvents="none">
      {particles.map(renderParticle)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  square: {
    position: 'absolute',
    shadowColor: Colors.full_white + '30',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 2,
  },
  diamond: {
    position: 'absolute',
    shadowColor: Colors.full_white + '30',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 2,
  },
  hexagon: {
    position: 'absolute',
    shadowColor: Colors.full_white + '30',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 2,
  },
  circle: {
    position: 'absolute',
    shadowColor: 'rgba(255, 255, 255, 0.3)',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 2,
  },
});

export default React.memo(ShapedParticleSystem);
