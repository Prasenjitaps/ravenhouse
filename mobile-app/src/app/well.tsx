import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useFocusEffect } from 'expo-router';

import { Fonts, Colors, Spacing } from '@/constants/theme';

const { width } = Dimensions.get('window');

const COMFORT_PROMPTS = [
  "Draw a deep breath. Let it fill you. Let it go. You do not have to carry everything all at once.",
  "The night is long, but it is quiet. There is peace to be found in the still hours.",
  "You are allowed to feel heavy. The stars do not apologize for shining in the dark.",
  "Let your thoughts rest. The world can wait until tomorrow.",
  "Like the raven, your dark wings can carry you through the storm.",
  "You are here. You are breathing. In this single moment, that is more than enough.",
  "Quiet your mind. Let the shadows hold you safely. You are not broken, just resting.",
  "It is okay if all you did today was survive. Tomorrow has its own path."
];

type BreathPhase = 'inhale' | 'hold1' | 'exhale' | 'hold2';

export default function WhisperingWellScreen() {
  const [phase, setPhase] = useState<BreathPhase>('inhale');
  const [phaseText, setPhaseText] = useState('Inhale...');
  const [currentQuote, setCurrentQuote] = useState(COMFORT_PROMPTS[0]);

  // Animated values
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const quoteOpacity = useRef(new Animated.Value(1)).current;

  // Track if tab is focused
  const [isFocused, setIsFocused] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      setIsFocused(true);
      return () => {
        setIsFocused(false);
      };
    }, [])
  );

  const triggerHaptic = (style = Haptics.ImpactFeedbackStyle.Light) => {
    Haptics.impactAsync(style).catch(() => {});
  };

  // Breathing loop control
  useEffect(() => {
    if (!isFocused) return;

    let cycleTimeout: ReturnType<typeof setTimeout>;
    
    const runBreathingCycle = (currentPhase: BreathPhase) => {
      triggerHaptic(Haptics.ImpactFeedbackStyle.Light);

      if (currentPhase === 'inhale') {
        setPhaseText('Inhale...');
        setPhase('inhale');
        
        // Scale up over 4 seconds
        Animated.timing(scaleAnim, {
          toValue: 1.65,
          duration: 4000,
          useNativeDriver: true,
        }).start(() => {
          if (isFocused) {
            runBreathingCycle('hold1');
          }
        });
      } else if (currentPhase === 'hold1') {
        setPhaseText('Hold...');
        setPhase('hold1');
        
        // Wait 4 seconds
        cycleTimeout = setTimeout(() => {
          if (isFocused) {
            runBreathingCycle('exhale');
          }
        }, 4000);
      } else if (currentPhase === 'exhale') {
        setPhaseText('Exhale...');
        setPhase('exhale');
        
        // Scale down over 4 seconds
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        }).start(() => {
          if (isFocused) {
            runBreathingCycle('hold2');
          }
        });
      } else if (currentPhase === 'hold2') {
        setPhaseText('Hold...');
        setPhase('hold2');
        
        // Wait 4 seconds
        cycleTimeout = setTimeout(() => {
          if (isFocused) {
            runBreathingCycle('inhale');
          }
        }, 4000);
      }
    };

    // Start cycle
    runBreathingCycle('inhale');

    return () => {
      clearTimeout(cycleTimeout);
      scaleAnim.stopAnimation();
    };
  }, [isFocused]);

  const handleNextQuote = () => {
    triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);

    // Fade out
    Animated.timing(quoteOpacity, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start(() => {
      // Find a non-repeating quote
      let nextQuote = currentQuote;
      while (nextQuote === currentQuote) {
        nextQuote = COMFORT_PROMPTS[Math.floor(Math.random() * COMFORT_PROMPTS.length)];
      }
      setCurrentQuote(nextQuote);

      // Fade in
      Animated.timing(quoteOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    });
  };

  // Interpolations for colors and style changes
  const outerBorderColor = scaleAnim.interpolate({
    inputRange: [1, 1.65],
    outputRange: ['rgba(165, 148, 249, 0.35)', 'rgba(165, 148, 249, 0.65)']
  });

  const innerBgColor = scaleAnim.interpolate({
    inputRange: [1, 1.65],
    outputRange: ['rgba(165, 148, 249, 0.18)', 'rgba(165, 148, 249, 0.32)']
  });

  const outerBgColor = scaleAnim.interpolate({
    inputRange: [1, 1.65],
    outputRange: ['rgba(165, 148, 249, 0.12)', 'rgba(165, 148, 249, 0.04)']
  });

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>The Whispering Well</Text>
        <Text style={styles.subtitle}>
          A quiet spot to anchor your awareness and ground your breathing
        </Text>
      </View>

      <View style={styles.content}>
        {/* Breathing Box Container */}
        <View style={styles.breathingContainer}>
          <Animated.View
            style={[
              styles.outerCircle,
              {
                transform: [{ scale: scaleAnim }],
                borderColor: outerBorderColor,
                backgroundColor: outerBgColor,
              }
            ]}
          >
            <Animated.View
              style={[
                styles.innerCircle,
                {
                  backgroundColor: innerBgColor
                }
              ]}
            />
          </Animated.View>
          <Text style={styles.breathText}>{phaseText}</Text>
        </View>

        {/* Comfort quote block */}
        <View style={styles.quoteContainer}>
          <Animated.Text style={[styles.quoteText, { opacity: quoteOpacity }]}>
            "{currentQuote}"
          </Animated.Text>
        </View>

        {/* Button to cycle prompts */}
        <TouchableOpacity style={styles.nextBtn} onPress={handleNextQuote}>
          <Ionicons name="chatbubble-ellipses-outline" size={18} color="#08090c" />
          <Text style={styles.nextBtnText}>Whisper another comfort</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090c',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 8,
    alignItems: 'center',
  },
  title: {
    fontFamily: Fonts.heading,
    fontSize: 26,
    color: '#eaeef5',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: Fonts.serif,
    fontSize: 14,
    color: '#8fa3be',
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 280,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  breathingContainer: {
    width: 250,
    height: 250,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 48,
  },
  outerCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#a594f9',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
      },
      android: {
        elevation: 2,
      }
    })
  },
  innerCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: '#a594f9',
    ...Platform.select({
      ios: {
        shadowColor: '#a594f9',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 15,
      },
      android: {
        elevation: 4,
      }
    })
  },
  breathText: {
    position: 'absolute',
    fontFamily: Fonts.serifItalic,
    fontSize: 22,
    color: '#eaeef5',
    letterSpacing: 1,
  },
  quoteContainer: {
    minHeight: 100,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    marginBottom: 32,
  },
  quoteText: {
    fontFamily: Fonts.serifItalic,
    fontSize: 16,
    color: '#eaeef5',
    textAlign: 'center',
    lineHeight: 24,
  },
  nextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#a594f9',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#a594f9',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
      },
      android: {
        elevation: 4,
      }
    })
  },
  nextBtnText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 14,
    color: '#08090c',
  },
});

