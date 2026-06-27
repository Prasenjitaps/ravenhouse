import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Slider from '@react-native-community/slider';
import { Audio } from 'expo-av';

import { Fonts, Spacing } from '@/constants/theme';

interface SoundChannel {
  id: string;
  title: string;
  description: string;
  icon: string;
  url: string;
  defaultVolume: number;
}

const SOUNDS: SoundChannel[] = [
  {
    id: 'rain',
    title: 'Rainfall',
    description: 'A heavy downpour washing over the window panes.',
    icon: 'rainy-outline',
    url: 'https://archive.org/download/ambient-soundscapes/Rain.mp3',
    defaultVolume: 0.5,
  },
  {
    id: 'wind',
    title: 'Whispering Wind',
    description: 'A cold, atmospheric wind whistling through empty valleys.',
    icon: 'thunderstorm-outline',
    url: 'https://archive.org/download/ambient-soundscapes/Wind.mp3',
    defaultVolume: 0.4,
  },
  {
    id: 'fire',
    title: 'Warm Fireplace',
    description: 'Wood crackling softly in an old brick hearth.',
    icon: 'flame-outline',
    url: 'https://archive.org/download/ambient-soundscapes/Fireplace.mp3',
    defaultVolume: 0.5,
  },
  {
    id: 'piano',
    title: 'Distant Piano',
    description: 'Slow, atmospheric piano chords echoing down the corridor.',
    icon: 'musical-note-outline',
    url: 'https://archive.org/download/ambient-soundscapes/DistantPiano.mp3',
    defaultVolume: 0.3,
  },
];

export default function ResonanceScreen() {
  const [audioStates, setAudioStates] = useState<Record<string, {
    playing: boolean;
    volume: number;
    loading: boolean;
    sound: Audio.Sound | null;
  }>>({
    rain: { playing: false, volume: 0.5, loading: false, sound: null },
    wind: { playing: false, volume: 0.4, loading: false, sound: null },
    fire: { playing: false, volume: 0.5, loading: false, sound: null },
    piano: { playing: false, volume: 0.3, loading: false, sound: null },
  });

  // Enable audio in silent mode for iOS
  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: true,
      playThroughEarpieceAndroid: false,
    });

    return () => {
      // Clean up all playing sounds on unmount
      Object.values(audioStates).forEach(async (state) => {
        if (state.sound) {
          try {
            await state.sound.unloadAsync();
          } catch (e) {
            console.error('Failed to unload sound on unmount:', e);
          }
        }
      });
    };
  }, []);

  const triggerHaptic = (style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Light) => {
    Haptics.impactAsync(style);
  };

  const toggleSound = async (id: string) => {
    const currentState = audioStates[id];
    triggerHaptic(Haptics.ImpactFeedbackStyle.Light);

    if (currentState.playing && currentState.sound) {
      // Turn OFF
      setAudioStates(prev => ({
        ...prev,
        [id]: { ...prev[id], playing: false }
      }));
      
      try {
        await currentState.sound.unloadAsync();
      } catch (e) {
        console.error('Error unloading sound:', e);
      }
      
      setAudioStates(prev => ({
        ...prev,
        [id]: { ...prev[id], sound: null }
      }));
    } else {
      // Turn ON
      setAudioStates(prev => ({
        ...prev,
        [id]: { ...prev[id], loading: true }
      }));

      const soundChannel = SOUNDS.find(s => s.id === id)!;
      const soundInstance = new Audio.Sound();

      try {
        await soundInstance.loadAsync(
          { uri: soundChannel.url },
          {
            shouldPlay: true,
            isLooping: true,
            volume: currentState.volume,
          }
        );

        setAudioStates(prev => ({
          ...prev,
          [id]: {
            ...prev[id],
            playing: true,
            loading: false,
            sound: soundInstance,
          }
        }));
      } catch (err) {
        console.error(`Failed to load sound channel ${id}:`, err);
        setAudioStates(prev => ({
          ...prev,
          [id]: { ...prev[id], loading: false }
        }));
        alert(`Failed to load ${soundChannel.title} stream.`);
      }
    }
  };

  const handleVolumeChange = async (id: string, vol: number) => {
    setAudioStates(prev => ({
      ...prev,
      [id]: { ...prev[id], volume: vol }
    }));

    const currentState = audioStates[id];
    if (currentState.sound && currentState.playing) {
      try {
        await currentState.sound.setVolumeAsync(vol);
      } catch (e) {
        console.error('Failed to change volume on native audio:', e);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>The Resonance Chamber</Text>
        <Text style={styles.subtitle}>Blend the sounds of solitude to set your creative atmosphere</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.grid}>
          {SOUNDS.map(sound => {
            const state = audioStates[sound.id];
            
            return (
              <View key={sound.id} style={[styles.ambientCard, state.playing && styles.ambientCardActive]}>
                <TouchableOpacity
                  style={[styles.iconWrapper, state.playing && styles.iconWrapperActive]}
                  onPress={() => toggleSound(sound.id)}
                  activeOpacity={0.8}
                >
                  {state.loading ? (
                    <ActivityIndicator size="small" color="#a594f9" />
                  ) : (
                    <Ionicons
                      name={sound.icon as any}
                      size={28}
                      color={state.playing ? '#08090c' : '#a594f9'}
                    />
                  )}
                </TouchableOpacity>

                <Text style={styles.soundTitle}>{sound.title}</Text>
                <Text style={styles.soundDesc}>{sound.description}</Text>

                <View style={styles.sliderGroup}>
                  <Text style={styles.sliderLabel}>Vol</Text>
                  <Slider
                    style={styles.slider}
                    minimumValue={0}
                    maximumValue={1}
                    value={state.volume}
                    onValueChange={vol => handleVolumeChange(sound.id, vol)}
                    minimumTrackTintColor="#a594f9"
                    maximumTrackTintColor="rgba(255, 255, 255, 0.08)"
                    thumbTintColor="#a594f9"
                  />
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090c',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.055)',
  },
  title: {
    fontFamily: Fonts.heading,
    fontSize: 22,
    color: '#eaeef5',
  },
  subtitle: {
    fontFamily: Fonts.serif,
    fontSize: 12,
    color: '#8fa3be',
    marginTop: 4,
    lineHeight: 16,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  grid: {
    gap: 20,
  },
  ambientCard: {
    backgroundColor: 'rgba(14, 16, 24, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  ambientCardActive: {
    borderColor: 'rgba(165, 148, 249, 0.2)',
  },
  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(165, 148, 249, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(165, 148, 249, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  iconWrapperActive: {
    backgroundColor: '#a594f9',
    borderColor: '#a594f9',
    shadowColor: '#a594f9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  soundTitle: {
    fontFamily: Fonts.heading,
    fontSize: 18,
    color: '#eaeef5',
  },
  soundDesc: {
    fontFamily: Fonts.serif,
    fontSize: 12,
    color: '#8fa3be',
    textAlign: 'center',
    lineHeight: 16,
    paddingHorizontal: 15,
  },
  sliderGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 10,
    marginTop: 10,
    paddingHorizontal: 10,
  },
  sliderLabel: {
    fontFamily: Fonts.sansMedium,
    fontSize: 10,
    color: '#586a7f',
    textTransform: 'uppercase',
  },
  slider: {
    flex: 1,
    height: 40,
  },
});
