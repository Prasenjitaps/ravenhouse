import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  ActivityIndicator,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router, useFocusEffect } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

import { Fonts, Colors, Spacing } from '@/constants/theme';
import { apiFetch, getUserSession, parseApiError, UserSession } from '@/utils/api';

export default function WriteScreen() {
  const [session, setSession] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(false);

  // Form Fields
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [penName, setPenName] = useState('');
  const [category, setCategory] = useState('poetry');
  const [fontFamily, setFontFamily] = useState('font-serif');
  const [theme, setTheme] = useState('theme-raven');
  const [isPrivate, setIsPrivate] = useState(false);
  const [mood, setMood] = useState('none');
  const [backdrop, setBackdrop] = useState('none');

  useFocusEffect(
    React.useCallback(() => {
      const checkSession = async () => {
        const user = await getUserSession();
        setSession(user);
        if (user) {
          setPenName(user.displayName);
        } else {
          // Send to auth if not logged in
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          router.push('/auth');
        }
      };
      checkSession();
    }, [])
  );

  const triggerHaptic = (style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Light) => {
    Haptics.impactAsync(style);
  };

  const handleRelease = async () => {
    if (!session) {
      router.push('/auth');
      return;
    }

    if (!title.trim() || !body.trim()) {
      triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);
      alert('Please let your words fill the page before releasing them.');
      return;
    }

    setLoading(true);
    triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const response = await apiFetch('/api/posts', {
        method: 'POST',
        body: JSON.stringify({
          title: title.trim(),
          body: body.trim(),
          category,
          font: fontFamily,
          theme,
          isPrivate,
          mood: mood === 'none' ? null : mood,
          backdrop: backdrop === 'none' ? null : backdrop,
          authorName: penName.trim() || 'Anonymous Soul'
        })
      });

      if (response.ok) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        
        // Reset inputs
        setTitle('');
        setBody('');
        setCategory('poetry');
        setFontFamily('font-serif');
        setTheme('theme-raven');
        setIsPrivate(false);
        setMood('none');
        setBackdrop('none');
        
        alert('Your words have been released to the wind.');
        router.replace('/'); // Redirect back to Sanctuary feed
      } else {
        alert(await parseApiError(response, 'Failed to release writing.'));
        triggerHaptic(Haptics.ImpactFeedbackStyle.Heavy);
      }
    } catch (err) {
      console.error('Error releasing writing:', err);
      alert('Could not connect to the sanctuary. Check your network.');
      triggerHaptic(Haptics.ImpactFeedbackStyle.Heavy);
    } finally {
      setLoading(false);
    }
  };

  const getThemeGradient = (cardTheme: string) => {
    switch (cardTheme) {
      case 'theme-mist':
        return ['rgba(20, 24, 33, 0.95)', 'rgba(32, 40, 52, 0.95)'] as const;
      case 'theme-twilight':
        return ['rgba(10, 12, 28, 0.95)', 'rgba(19, 23, 50, 0.95)'] as const;
      case 'theme-raven':
      default:
        return ['rgba(8, 9, 12, 0.95)', 'rgba(16, 18, 26, 0.95)'] as const;
    }
  };

  const getCardFont = (fontKey: string) => {
    switch (fontKey) {
      case 'font-typewriter': return Fonts.typewriter;
      case 'font-gothic': return Fonts.serifItalic;
      case 'font-serif':
      default:
        return Fonts.serif;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={styles.title}>The Writing Desk</Text>
            <Text style={styles.subtitle}>Transfer your thoughts from the dark corners of the mind onto paper</Text>
          </View>

          {/* Live Preview Card */}
          <View style={styles.previewWrapper}>
            <Text style={styles.previewLabel}>LIVE PREVIEW</Text>
            <LinearGradient
              colors={getThemeGradient(theme)}
              style={styles.previewCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              {backdrop !== 'none' && (
                <View style={styles.backdropIndicator}>
                  <Text style={{ fontSize: 11, opacity: 0.25 }}>🪄 {backdrop}</Text>
                </View>
              )}

              <View style={styles.previewCardHeader}>
                <Text style={styles.previewCardCategory}>
                  {category.toUpperCase()} {mood !== 'none' ? `· ${mood}` : ''}
                </Text>
                <Text style={styles.previewCardPrivacy}>{isPrivate ? '🔒 Private' : '🔓 Public'}</Text>
              </View>

              <Text style={styles.previewCardTitle} numberOfLines={1}>
                {title.trim() || 'Give it a title...'}
              </Text>
              
              <Text
                style={[styles.previewCardBody, { fontFamily: getCardFont(fontFamily) }]}
                numberOfLines={3}
              >
                {body.trim() || 'Write your words here... Let them take shape slowly.'}
              </Text>

              <Text style={styles.previewCardAuthor}>By {penName || 'Anonymous Soul'}</Text>
            </LinearGradient>
          </View>

          {/* Text Inputs */}
          <View style={styles.inputSection}>
            <TextInput
              style={styles.titleInput}
              placeholder="Give it a title..."
              placeholderTextColor="#586a7f"
              value={title}
              onChangeText={setTitle}
              maxLength={60}
            />

            <TextInput
              style={styles.bodyInput}
              placeholder="Write your words here..."
              placeholderTextColor="#586a7f"
              value={body}
              onChangeText={setBody}
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* Customization Options Panels */}
          <View style={styles.optionsSection}>
            <Text style={styles.optionsHeader}>Customization Options</Text>

            {/* Category Select */}
            <View style={styles.optionGroup}>
              <Text style={styles.optionLabel}>Style Category</Text>
              <View style={styles.selectorGrid}>
                {[
                  { id: 'poetry', label: 'Poetry' },
                  { id: 'journal', label: 'Journal' },
                  { id: 'creation', label: 'Thought' }
                ].map(opt => (
                  <TouchableOpacity
                    key={opt.id}
                    style={[styles.optionBtn, category === opt.id && styles.optionBtnActive]}
                    onPress={() => { triggerHaptic(); setCategory(opt.id); }}
                  >
                    <Text style={[styles.optionBtnText, category === opt.id && styles.optionBtnTextActive]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Typography Select */}
            <View style={styles.optionGroup}>
              <Text style={styles.optionLabel}>Typography Type</Text>
              <View style={styles.selectorGrid}>
                {[
                  { id: 'font-serif', label: 'Serif' },
                  { id: 'font-typewriter', label: 'Courier' },
                  { id: 'font-gothic', label: 'Gothic' }
                ].map(opt => (
                  <TouchableOpacity
                    key={opt.id}
                    style={[styles.optionBtn, fontFamily === opt.id && styles.optionBtnActive]}
                    onPress={() => { triggerHaptic(); setFontFamily(opt.id); }}
                  >
                    <Text style={[styles.optionBtnText, fontFamily === opt.id && styles.optionBtnTextActive]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Theme Select */}
            <View style={styles.optionGroup}>
              <Text style={styles.optionLabel}>Card Theme</Text>
              <View style={styles.selectorGrid}>
                {[
                  { id: 'theme-raven', label: 'Raven' },
                  { id: 'theme-mist', label: 'Mist' },
                  { id: 'theme-twilight', label: 'Twilight' }
                ].map(opt => (
                  <TouchableOpacity
                    key={opt.id}
                    style={[styles.optionBtn, theme === opt.id && styles.optionBtnActive]}
                    onPress={() => { triggerHaptic(); setTheme(opt.id); }}
                  >
                    <Text style={[styles.optionBtnText, theme === opt.id && styles.optionBtnTextActive]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Visibility Toggle */}
            <View style={styles.optionGroup}>
              <Text style={styles.optionLabel}>Visibility</Text>
              <View style={styles.selectorGrid}>
                {[
                  { id: false, label: 'Public' },
                  { id: true, label: 'Private' }
                ].map(opt => (
                  <TouchableOpacity
                    key={opt.label}
                    style={[styles.optionBtn, isPrivate === opt.id && styles.optionBtnActive]}
                    onPress={() => { triggerHaptic(); setIsPrivate(opt.id); }}
                  >
                    <Text style={[styles.optionBtnText, isPrivate === opt.id && styles.optionBtnTextActive]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Mood Select */}
            <View style={styles.optionGroup}>
              <Text style={styles.optionLabel}>Atmospheric Mood</Text>
              <View style={[styles.selectorGrid, { flexWrap: 'wrap' }]}>
                {[
                  { id: 'none', label: 'None' },
                  { id: 'fog', label: 'Fog' },
                  { id: 'drizzle', label: 'Rain' },
                  { id: 'dusk', label: 'Dusk' },
                  { id: 'wind', label: 'Wind' },
                  { id: 'night', label: 'Night' }
                ].map(opt => (
                  <TouchableOpacity
                    key={opt.id}
                    style={[styles.optionBtn, { minWidth: '30%' }, mood === opt.id && styles.optionBtnActive]}
                    onPress={() => { triggerHaptic(); setMood(opt.id); }}
                  >
                    <Text style={[styles.optionBtnText, mood === opt.id && styles.optionBtnTextActive]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Backdrop Select */}
            <View style={styles.optionGroup}>
              <Text style={styles.optionLabel}>Backdrop Effect</Text>
              <View style={[styles.selectorGrid, { flexWrap: 'wrap' }]}>
                {[
                  { id: 'none', label: 'None' },
                  { id: 'raindrops', label: 'Raindrops' },
                  { id: 'fog', label: 'Mist/Fog' },
                  { id: 'stars', label: 'Starlight' },
                  { id: 'leaves', label: 'Autumn Leaves' }
                ].map(opt => (
                  <TouchableOpacity
                    key={opt.id}
                    style={[styles.optionBtn, { minWidth: '45%' }, backdrop === opt.id && styles.optionBtnActive]}
                    onPress={() => { triggerHaptic(); setBackdrop(opt.id); }}
                  >
                    <Text style={[styles.optionBtnText, backdrop === opt.id && styles.optionBtnTextActive]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Pen Name */}
            <View style={styles.optionGroup}>
              <Text style={styles.optionLabel}>Pen Name</Text>
              <TextInput
                style={styles.penNameInput}
                placeholder="Anonymous Soul"
                placeholderTextColor="#586a7f"
                value={penName}
                onChangeText={setPenName}
              />
            </View>
          </View>

          {/* Release Button */}
          <TouchableOpacity
            style={[styles.releaseBtn, loading && styles.releaseBtnDisabled]}
            onPress={handleRelease}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#08090c" size="small" />
            ) : (
              <>
                <Ionicons name="paper-plane-outline" size={16} color="#08090c" style={{ marginRight: 6 }} />
                <Text style={styles.releaseBtnText}>Release to the Wind</Text>
              </>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090c',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
    gap: 20,
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.055)',
    paddingBottom: 15,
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
  previewWrapper: {
    gap: 8,
  },
  previewLabel: {
    fontFamily: Fonts.sansMedium,
    fontSize: 9,
    color: '#586a7f',
    letterSpacing: 1.5,
  },
  previewCard: {
    padding: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    height: 150,
    justifyContent: 'space-between',
    position: 'relative',
  },
  backdropIndicator: {
    position: 'absolute',
    top: 10,
    right: 12,
  },
  previewCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  previewCardCategory: {
    fontFamily: Fonts.sansMedium,
    fontSize: 8,
    color: '#8fa3be',
    letterSpacing: 1,
  },
  previewCardPrivacy: {
    fontFamily: Fonts.sans,
    fontSize: 8,
    color: '#586a7f',
  },
  previewCardTitle: {
    fontFamily: Fonts.heading,
    fontSize: 16,
    color: '#eaeef5',
  },
  previewCardBody: {
    fontSize: 12,
    color: '#8fa3be',
    lineHeight: 16,
  },
  previewCardAuthor: {
    fontFamily: Fonts.serifItalic,
    fontSize: 11,
    color: '#586a7f',
  },
  inputSection: {
    gap: 12,
  },
  titleInput: {
    backgroundColor: 'rgba(14, 16, 24, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    borderRadius: 10,
    padding: 14,
    color: '#eaeef5',
    fontFamily: Fonts.heading,
    fontSize: 16,
  },
  bodyInput: {
    backgroundColor: 'rgba(14, 16, 24, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    borderRadius: 10,
    padding: 14,
    color: '#eaeef5',
    fontFamily: Fonts.serif,
    fontSize: 15,
    minHeight: 180,
    lineHeight: 22,
  },
  optionsSection: {
    backgroundColor: 'rgba(14, 16, 24, 0.3)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 14,
    padding: 18,
    gap: 15,
  },
  optionsHeader: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: '#eaeef5',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.055)',
    paddingBottom: 8,
  },
  optionGroup: {
    gap: 6,
  },
  optionLabel: {
    fontFamily: Fonts.sansMedium,
    fontSize: 10,
    color: '#8fa3be',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  selectorGrid: {
    flexDirection: 'row',
    gap: 6,
  },
  optionBtn: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.015)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 6,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionBtnActive: {
    backgroundColor: 'rgba(165, 148, 249, 0.1)',
    borderColor: 'rgba(165, 148, 249, 0.25)',
  },
  optionBtnText: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: '#8fa3be',
  },
  optionBtnTextActive: {
    fontFamily: Fonts.sansMedium,
    color: '#a594f9',
  },
  penNameInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.015)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: '#eaeef5',
    fontFamily: Fonts.sans,
    fontSize: 13,
  },
  releaseBtn: {
    backgroundColor: '#a594f9',
    borderRadius: 8,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#a594f9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  releaseBtnDisabled: {
    backgroundColor: '#586a7f',
    opacity: 0.5,
  },
  releaseBtnText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 14,
    color: '#08090c',
  },
});


