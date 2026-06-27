import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';

import { Fonts } from '@/constants/theme';
import { apiFetch, saveUserSession, parseApiError } from '@/utils/api';

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form Fields
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('avatar-raven');

  const triggerHaptic = (style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Light) => {
    Haptics.impactAsync(style);
  };

  const handleToggleForm = () => {
    triggerHaptic();
    setIsLogin(!isLogin);
    setErrorMsg('');
  };

  const validateForm = () => {
    if (!username.trim() || !password.trim()) {
      setErrorMsg('Please fill in coordinates (username) and password.');
      return false;
    }
    if (!isLogin && !displayName.trim()) {
      setErrorMsg('Please whisper a pen name (display name) to represent you.');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);
      return;
    }

    setLoading(true);
    setErrorMsg('');
    triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const endpoint = '/api/auth';
      const payload = isLogin
        ? { action: 'login', username: username.trim(), password }
        : {
            action: 'register',
            username: username.trim(),
            password,
            displayName: displayName.trim(),
            avatarId: selectedAvatar,
            turnstileToken: 'bypass-mobile-app' // Backend bypasses Turnstile validation for mobile requests or checks node dev mode
          };

      const response = await apiFetch(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const data = await response.json();
        
        // Save secure session on device
        await saveUserSession({
          username: data.user.username,
          passwordHash: data.user.passwordHash,
          displayName: data.user.displayName,
          avatarId: data.user.avatarId || 'avatar-raven'
        });

        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        
        // Go back to feed
        if (router.canGoBack()) {
          router.back();
        } else {
          router.replace('/');
        }
      } else {
        const errText = await parseApiError(response, 'Authentication failed.');
        setErrorMsg(errText);
        triggerHaptic(Haptics.ImpactFeedbackStyle.Heavy);
      }
    } catch (err) {
      console.error('Auth request error:', err);
      setErrorMsg('Cannot reach the sanctuary. Check your connection.');
      triggerHaptic(Haptics.ImpactFeedbackStyle.Heavy);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Header */}
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => { triggerHaptic(); router.back(); }}
          >
            <Ionicons name="arrow-back" size={24} color="#eaeef5" />
            <Text style={styles.backBtnText}>Return</Text>
          </TouchableOpacity>

          <View style={styles.branding}>
            <Text style={styles.title}>Raven House</Text>
            <Text style={styles.subtitle}>
              {isLogin
                ? 'Enter the sanctuary. Sync your library and reflections.'
                : 'Begin your journey. Anchor your soul within the quiet rooms.'}
            </Text>
          </View>

          {/* Form */}
          <View style={styles.formCard}>
            {errorMsg ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle-outline" size={16} color="#fda4af" />
                <Text style={styles.errorText}>{errorMsg}</Text>
              </View>
            ) : null}

            {!isLogin && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Pen Name (Display Name)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Lost Sailor"
                  placeholderTextColor="#586a7f"
                  value={displayName}
                  onChangeText={setDisplayName}
                  autoCapitalize="words"
                />
              </View>
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Celestial Coordinate (Username)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. wanderer12"
                placeholderTextColor="#586a7f"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Secret Key (Password)</Text>
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#586a7f"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            {/* Avatar representation selection for Register sheet */}
            {!isLogin && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Spirit Emblem (Avatar)</Text>
                <View style={styles.avatarGrid}>
                  {[
                    { id: 'avatar-raven', label: 'Raven', icon: 'bird-outline' },
                    { id: 'avatar-moon', label: 'Moon', icon: 'moon-outline' },
                    { id: 'avatar-lantern', label: 'Lantern', icon: 'flashlight-outline' },
                    { id: 'avatar-pine', label: 'Pine', icon: 'leaf-outline' }
                  ].map(avatar => (
                    <TouchableOpacity
                      key={avatar.id}
                      style={[
                        styles.avatarOption,
                        selectedAvatar === avatar.id && styles.avatarOptionSelected
                      ]}
                      onPress={() => { triggerHaptic(); setSelectedAvatar(avatar.id); }}
                    >
                      <Ionicons
                        name={avatar.icon as any}
                        size={20}
                        color={selectedAvatar === avatar.id ? '#a594f9' : '#8fa3be'}
                      />
                      <Text
                        style={[
                          styles.avatarLabel,
                          selectedAvatar === avatar.id && styles.avatarLabelActive
                        ]}
                      >
                        {avatar.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            <TouchableOpacity
              style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#08090c" size="small" />
              ) : (
                <Text style={styles.submitBtnText}>
                  {isLogin ? 'Authenticate' : 'Begin the Journey'}
                </Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Toggle sheet */}
          <TouchableOpacity style={styles.toggleLink} onPress={handleToggleForm}>
            <Text style={styles.toggleLinkText}>
              {isLogin
                ? 'First time visiting? Create a profile'
                : 'Already registered? Enter the House'}
            </Text>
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
    padding: 24,
    justifyContent: 'center',
    flexGrow: 1,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 30,
    gap: 6,
  },
  backBtnText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 14,
    color: '#eaeef5',
  },
  branding: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontFamily: Fonts.heading,
    fontSize: 32,
    color: '#eaeef5',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: Fonts.serif,
    fontSize: 14,
    color: '#8fa3be',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 10,
  },
  formCard: {
    backgroundColor: 'rgba(14, 16, 24, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    borderRadius: 16,
    padding: 20,
    gap: 15,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(244, 63, 94, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(244, 63, 94, 0.2)',
    padding: 10,
    borderRadius: 8,
    gap: 8,
  },
  errorText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: '#fda4af',
    flex: 1,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11,
    color: '#8fa3be',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#eaeef5',
    fontFamily: Fonts.sans,
    fontSize: 14,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  avatarOption: {
    flex: 1,
    minWidth: '45%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.01)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 8,
  },
  avatarOptionSelected: {
    backgroundColor: 'rgba(165, 148, 249, 0.1)',
    borderColor: 'rgba(165, 148, 249, 0.25)',
  },
  avatarLabel: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: '#8fa3be',
  },
  avatarLabelActive: {
    fontFamily: Fonts.sansMedium,
    color: '#a594f9',
  },
  submitBtn: {
    backgroundColor: '#a594f9',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#a594f9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  submitBtnDisabled: {
    backgroundColor: '#586a7f',
    opacity: 0.5,
  },
  submitBtnText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 14,
    color: '#08090c',
  },
  toggleLink: {
    alignItems: 'center',
    marginTop: 20,
    padding: 10,
  },
  toggleLinkText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: '#a594f9',
    textDecorationLine: 'underline',
  },
});
