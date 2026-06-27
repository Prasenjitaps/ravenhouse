import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  FlatList,
  ActivityIndicator,
  Modal,
  Switch,
  Dimensions,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as Notifications from 'expo-notifications';
import * as SecureStore from 'expo-secure-store';
import { router, useFocusEffect } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

import { Fonts, Colors, Spacing } from '@/constants/theme';
import { apiFetch, getUserSession, clearUserSession, parseApiError, UserSession } from '@/utils/api';

const { width } = Dimensions.get('window');

// Configure notifications handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

interface Post {
  id: string;
  title: string;
  body: string;
  category: string;
  font: string;
  theme: string;
  author_display_name: string;
  author_username: string;
  created_at: number;
  likes: number;
  liked: boolean;
  bookmarked: boolean;
  mood?: string | null;
  backdrop?: string | null;
}

interface UserProfileDetails {
  username: string;
  displayName: string;
  avatarId: string;
  createdAt: number;
  postsCount: number;
  totalLikes: number;
  followersCount: number;
  followingCount: number;
}

const NOTIFICATION_SETTING_KEY = 'ravenhouse_daily_notifications';

export default function ProfileScreen() {
  const [session, setSession] = useState<UserSession | null>(null);
  const [profileDetails, setProfileDetails] = useState<UserProfileDetails | null>(null);
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Post[]>([]);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [activeTab, setActiveTab] = useState<'bookmarks' | 'atmosphere'>('bookmarks');

  // Detailed post modal
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      const init = async () => {
        const user = await getUserSession();
        if (!user) {
          router.replace('/auth');
          return;
        }
        setSession(user);
        await loadProfileData(user);
        await checkNotificationStatus();
      };
      init();
    }, [activeTab])
  );

  const triggerHaptic = (style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Light) => {
    Haptics.impactAsync(style).catch(() => {});
  };

  const loadProfileData = async (user: UserSession) => {
    try {
      setLoading(true);
      // Fetch user detail stats
      const userRes = await apiFetch(`/api/users?username=${user.username}`);
      if (userRes.ok) {
        const userData = await userRes.json();
        setProfileDetails(userData.user);
      }

      // Fetch bookmarked posts
      const bookmarkRes = await apiFetch('/api/posts?bookmarked=true');
      if (bookmarkRes.ok) {
        const bookmarkData = await bookmarkRes.json();
        setBookmarkedPosts(bookmarkData.posts || []);
      }

      // Fetch user's own posts for Atmosphere calculation
      const postsRes = await apiFetch(`/api/posts?author=${user.username}`);
      if (postsRes.ok) {
        const postsData = await postsRes.json();
        setUserPosts(postsData.posts || []);
      }
    } catch (err) {
      console.error('Failed to load profile data:', err);
    } finally {
      setLoading(false);
    }
  };

  const checkNotificationStatus = async () => {
    try {
      const stored = await SecureStore.getItemAsync(NOTIFICATION_SETTING_KEY);
      setNotificationsEnabled(stored === 'true');
    } catch (e) {
      console.error('Error checking notification setting', e);
    }
  };

  const handleToggleNotifications = async (value: boolean) => {
    triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);

    if (value) {
      // Request permissions
      const { status } = await Notifications.getPermissionsAsync();
      let finalStatus = status;
      if (status !== 'granted') {
        const { status: askStatus } = await Notifications.requestPermissionsAsync();
        finalStatus = askStatus;
      }

      if (finalStatus !== 'granted') {
        alert('Notification permissions are required to set daily reminders.');
        setNotificationsEnabled(false);
        return;
      }

      // Schedule at 9:00 PM (21:00)
      try {
        await Notifications.cancelAllScheduledNotificationsAsync();
        await Notifications.scheduleNotificationAsync({
          content: {
            title: "The Twilight Falls",
            body: "Step into the Writing Desk of Raven House and record your reflections.",
            sound: true,
          },
          trigger: {
            hour: 21,
            minute: 0,
            repeats: true,
          } as any,
        });

        await SecureStore.setItemAsync(NOTIFICATION_SETTING_KEY, 'true');
        setNotificationsEnabled(true);
      } catch (err) {
        console.error('Error scheduling notification:', err);
        alert('Failed to schedule daily reminders.');
        setNotificationsEnabled(false);
      }
    } else {
      // Disable
      try {
        await Notifications.cancelAllScheduledNotificationsAsync();
        await SecureStore.setItemAsync(NOTIFICATION_SETTING_KEY, 'false');
        setNotificationsEnabled(false);
      } catch (err) {
        console.error('Error cancelling notifications:', err);
      }
    }
  };

  const handleLogout = async () => {
    triggerHaptic(Haptics.ImpactFeedbackStyle.Heavy);
    await clearUserSession();
    router.replace('/');
  };

  const handleOpenPost = (post: Post) => {
    triggerHaptic(Haptics.ImpactFeedbackStyle.Light);
    setSelectedPost(post);
    setDetailModalVisible(true);
  };

  const handleToggleBookmark = async (post: Post) => {
    triggerHaptic(Haptics.ImpactFeedbackStyle.Light);

    // Optimistically remove from state
    setBookmarkedPosts(prev => prev.filter(p => p.id !== post.id));
    if (selectedPost && selectedPost.id === post.id) {
      setSelectedPost(prev => prev ? { ...prev, bookmarked: false } : null);
    }

    try {
      const response = await apiFetch('/api/bookmarks', {
        method: 'POST',
        body: JSON.stringify({ postId: post.id })
      });
      if (!response.ok) {
        // Revert
        if (session) loadProfileData(session);
      }
    } catch (err) {
      console.error('Error toggling bookmark:', err);
      if (session) loadProfileData(session);
    }
  };

  // Helper selectors
  const getAvatarIconName = (avatarId: string): any => {
    switch (avatarId) {
      case 'avatar-moon': return 'moon-outline';
      case 'avatar-lantern': return 'flashlight-outline';
      case 'avatar-pine': return 'leaf-outline';
      case 'avatar-raven':
      default:
        return 'eye-outline';
    }
  };

  const getPoeticTitle = (postsCount: number) => {
    if (postsCount <= 0) return "Silent Observer";
    if (postsCount <= 2) return "Whispering Shadow";
    if (postsCount <= 5) return "Scribe of Solitude";
    if (postsCount <= 10) return "Weaver of Twilight";
    if (postsCount <= 20) return "Archivist of Sorrows";
    return "Sovereign Raven";
  };

  const calculateSilverShards = (postsCount: number, totalLikes: number) => {
    return (postsCount * 10) + (totalLikes * 2);
  };

  // Atmosphere logs stats calculations
  const calculateAtmosphereStats = () => {
    const counts = {
      fog: 0,
      drizzle: 0,
      dusk: 0,
      wind: 0,
      night: 0,
      none: 0
    };

    userPosts.forEach(post => {
      const mood = post.mood || 'none';
      if (mood in counts) {
        counts[mood as keyof typeof counts] += 1;
      } else {
        counts.none += 1;
      }
    });

    return counts;
  };

  const moodDetails = [
    { id: 'drizzle', label: 'Rain', emoji: '🌧️', color: '#60a5fa' },
    { id: 'fog', label: 'Fog', emoji: '🌫️', color: '#94a3b8' },
    { id: 'dusk', label: 'Dusk', emoji: '🌆', color: '#f59e0b' },
    { id: 'wind', label: 'Wind', emoji: '🍃', color: '#34d399' },
    { id: 'night', label: 'Night', emoji: '🌙', color: '#a594f9' },
    { id: 'none', label: 'Normal', emoji: '✦', color: '#eaeef5' },
  ];

  const atmosphereStats = calculateAtmosphereStats();
  const maxAtmosphereCount = Math.max(...Object.values(atmosphereStats), 1);

  // Card Rendering helpers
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

  const getCardFont = (fontFamily: string) => {
    switch (fontFamily) {
      case 'font-typewriter': return Fonts.typewriter;
      case 'font-gothic': return Fonts.serifItalic;
      case 'font-serif':
      default:
        return Fonts.serif;
    }
  };

  const formatTime = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header bar */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => { triggerHaptic(); router.replace('/'); }}
        >
          <Ionicons name="arrow-back" size={22} color="#eaeef5" />
          <Text style={styles.backBtnText}>Sanctuary</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile Room</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color="#fda4af" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* User Card */}
        {profileDetails && (
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <Ionicons
                name={getAvatarIconName(profileDetails.avatarId) as any}
                size={36}
                color="#a594f9"
              />
            </View>
            <Text style={styles.displayName}>{profileDetails.displayName}</Text>
            <Text style={styles.username}>@{profileDetails.username}</Text>
            
            <View style={styles.titleBadge}>
              <Text style={styles.titleText}>{getPoeticTitle(profileDetails.postsCount)}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statVal}>
                  ✦ {calculateSilverShards(profileDetails.postsCount, profileDetails.totalLikes)}
                </Text>
                <Text style={styles.statLbl}>Shards</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statVal}>{profileDetails.postsCount}</Text>
                <Text style={styles.statLbl}>Writings</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statVal}>{profileDetails.followersCount}</Text>
                <Text style={styles.statLbl}>Aligns</Text>
              </View>
            </View>
          </View>
        )}

        {/* Daily Reminders Scheduler */}
        <View style={styles.reminderCard}>
          <View style={styles.reminderInfo}>
            <Ionicons name="notifications-outline" size={20} color="#a594f9" />
            <View>
              <Text style={styles.reminderTitle}>Daily Twilight Reminders</Text>
              <Text style={styles.reminderDesc}>Receive a whisper at 9:00 PM to record reflections</Text>
            </View>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={handleToggleNotifications}
            trackColor={{ false: '#1e293b', true: 'rgba(165, 148, 249, 0.4)' }}
            thumbColor={notificationsEnabled ? '#a594f9' : '#475569'}
          />
        </View>

        {/* Tab Controls */}
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'bookmarks' && styles.tabBtnActive]}
            onPress={() => { triggerHaptic(); setActiveTab('bookmarks'); }}
          >
            <Text style={[styles.tabBtnText, activeTab === 'bookmarks' && styles.tabBtnTextActive]}>
              Saved Library ({bookmarkedPosts.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'atmosphere' && styles.tabBtnActive]}
            onPress={() => { triggerHaptic(); setActiveTab('atmosphere'); }}
          >
            <Text style={[styles.tabBtnText, activeTab === 'atmosphere' && styles.tabBtnTextActive]}>
              Atmosphere Logs
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tab Contents */}
        {loading ? (
          <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#a594f9" />
        ) : activeTab === 'bookmarks' ? (
          bookmarkedPosts.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="bookmark-outline" size={40} color="#586a7f" />
              <Text style={styles.emptyText}>Your saved bookmarks are empty.</Text>
            </View>
          ) : (
            <View style={styles.feedContainer}>
              {bookmarkedPosts.map(item => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.cardWrapper}
                  onPress={() => handleOpenPost(item)}
                  activeOpacity={0.9}
                >
                  <LinearGradient
                    colors={getThemeGradient(item.theme)}
                    style={styles.card}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <View style={styles.cardHeader}>
                      <Text style={styles.cardCategory}>
                        {item.category.toUpperCase()}
                      </Text>
                      <Text style={styles.cardTime}>{formatTime(item.created_at)}</Text>
                    </View>

                    <Text style={styles.cardTitle}>{item.title}</Text>
                    
                    <Text
                      style={[styles.cardBody, { fontFamily: getCardFont(item.font) }]}
                      numberOfLines={3}
                    >
                      {item.body}
                    </Text>

                    <View style={styles.cardFooter}>
                      <Text style={styles.cardAuthor}>By {item.author_display_name}</Text>
                      <View style={styles.cardActions}>
                        <TouchableOpacity
                          style={styles.actionBtn}
                          onPress={() => handleToggleBookmark(item)}
                        >
                          <Ionicons name="bookmark" size={18} color="#e8c87a" />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </View>
          )
        ) : (
          /* Atmosphere Logs Dashboard chart */
          <View style={styles.atmosphereCard}>
            <Text style={styles.atmosphereTitle}>Weather Mood Frequencies</Text>
            <Text style={styles.atmosphereSubtitle}>
              An analysis of the emotional climates in your written posts.
            </Text>
            <View style={styles.chartContainer}>
              {moodDetails.map(mood => {
                const count = atmosphereStats[mood.id as keyof typeof atmosphereStats] || 0;
                const percentage = (count / maxAtmosphereCount) * 100;

                return (
                  <View key={mood.id} style={styles.chartRow}>
                    <View style={styles.chartLabelBox}>
                      <Text style={styles.chartEmoji}>{mood.emoji}</Text>
                      <Text style={styles.chartMoodName}>{mood.label}</Text>
                    </View>
                    <View style={styles.chartBarWrapper}>
                      <View
                        style={[
                          styles.chartBar,
                          {
                            width: `${Math.max(percentage, 5)}%`,
                            backgroundColor: mood.color,
                          }
                        ]}
                      />
                    </View>
                    <Text style={styles.chartCountText}>{count}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bookmarks detailed lightbox modal */}
      {selectedPost && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={detailModalVisible}
          onRequestClose={() => setDetailModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalDragHandle} />

              <View style={styles.modalHeader}>
                <TouchableOpacity
                  style={styles.modalCloseBtn}
                  onPress={() => { triggerHaptic(); setDetailModalVisible(false); }}
                >
                  <Ionicons name="close" size={24} color="#eaeef5" />
                </TouchableOpacity>
                <Text style={styles.modalHeaderCategory}>
                  {selectedPost.category.toUpperCase()}
                </Text>
                <TouchableOpacity
                  style={styles.modalBookmarkBtn}
                  onPress={() => handleToggleBookmark(selectedPost)}
                >
                  <Ionicons
                    name={selectedPost.bookmarked ? 'bookmark' : 'bookmark-outline'}
                    size={22}
                    color={selectedPost.bookmarked ? '#e8c87a' : '#8fa3be'}
                  />
                </TouchableOpacity>
              </View>

              <ScrollView contentContainerStyle={styles.modalScroll}>
                <Text style={styles.modalTitle}>{selectedPost.title}</Text>
                
                <Text style={[styles.modalBodyText, { fontFamily: getCardFont(selectedPost.font) }]}>
                  {selectedPost.body}
                </Text>
                
                <View style={styles.modalMeta}>
                  <Text style={styles.modalAuthor}>Penned by {selectedPost.author_display_name}</Text>
                  <Text style={styles.modalDate}>Released {new Date(selectedPost.created_at).toLocaleDateString()}</Text>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090c',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 56,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.055)',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  backBtnText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 14,
    color: '#eaeef5',
  },
  headerTitle: {
    fontFamily: Fonts.heading,
    fontSize: 18,
    color: '#eaeef5',
  },
  logoutBtn: {
    padding: 4,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  profileCard: {
    backgroundColor: 'rgba(14, 16, 24, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(165, 148, 249, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(165, 148, 249, 0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  displayName: {
    fontFamily: Fonts.heading,
    fontSize: 22,
    color: '#eaeef5',
    marginBottom: 4,
  },
  username: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    color: '#8fa3be',
    marginBottom: 12,
  },
  titleBadge: {
    backgroundColor: 'rgba(165, 148, 249, 0.12)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(165, 148, 249, 0.22)',
    marginBottom: 20,
  },
  titleText: {
    fontFamily: Fonts.serifItalic,
    fontSize: 13,
    color: '#a594f9',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.055)',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statBox: {
    alignItems: 'center',
  },
  statVal: {
    fontFamily: Fonts.sansMedium,
    fontSize: 16,
    color: '#eaeef5',
    marginBottom: 4,
  },
  statLbl: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: '#586a7f',
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(14, 16, 24, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  reminderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  reminderTitle: {
    fontFamily: Fonts.sansMedium,
    fontSize: 14,
    color: '#eaeef5',
    marginBottom: 2,
  },
  reminderDesc: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: '#586a7f',
    maxWidth: '90%',
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.055)',
    marginBottom: 20,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  tabBtnActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#a594f9',
  },
  tabBtnText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 14,
    color: '#586a7f',
  },
  tabBtnTextActive: {
    color: '#eaeef5',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    gap: 12,
  },
  emptyText: {
    fontFamily: Fonts.serif,
    fontSize: 14,
    color: '#8fa3be',
    textAlign: 'center',
  },
  feedContainer: {
    gap: Spacing.three,
  },
  cardWrapper: {
    width: '100%',
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cardCategory: {
    fontFamily: Fonts.sansMedium,
    fontSize: 10,
    color: '#a594f9',
    letterSpacing: 1,
  },
  cardTime: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    color: '#586a7f',
  },
  cardTitle: {
    fontFamily: Fonts.heading,
    fontSize: 18,
    color: '#eaeef5',
    marginBottom: 8,
  },
  cardBody: {
    fontSize: 14,
    color: '#c8d9f0',
    lineHeight: 20,
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardAuthor: {
    fontFamily: Fonts.serifItalic,
    fontSize: 13,
    color: '#8fa3be',
  },
  cardActions: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  actionBtn: {
    padding: 4,
  },
  atmosphereCard: {
    backgroundColor: 'rgba(14, 16, 24, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    borderRadius: 16,
    padding: 20,
  },
  atmosphereTitle: {
    fontFamily: Fonts.heading,
    fontSize: 18,
    color: '#eaeef5',
    marginBottom: 4,
  },
  atmosphereSubtitle: {
    fontFamily: Fonts.serif,
    fontSize: 12,
    color: '#8fa3be',
    marginBottom: 24,
  },
  chartContainer: {
    gap: 16,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chartLabelBox: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 80,
    gap: 8,
  },
  chartEmoji: {
    fontSize: 16,
  },
  chartMoodName: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: '#8fa3be',
  },
  chartBarWrapper: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 4,
    marginHorizontal: 12,
    overflow: 'hidden',
  },
  chartBar: {
    height: '100%',
    borderRadius: 4,
    opacity: 0.85,
  },
  chartCountText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: '#eaeef5',
    width: 24,
    textAlign: 'right',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
  },
  modalContent: {
    backgroundColor: '#08090c',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalDragHandle: {
    width: 40,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.055)',
  },
  modalCloseBtn: {
    padding: 4,
  },
  modalHeaderCategory: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11,
    color: '#a594f9',
    letterSpacing: 1,
  },
  modalBookmarkBtn: {
    padding: 4,
  },
  modalScroll: {
    padding: 24,
    paddingBottom: 48,
  },
  modalTitle: {
    fontFamily: Fonts.heading,
    fontSize: 24,
    color: '#eaeef5',
    marginBottom: 16,
    lineHeight: 32,
  },
  modalBodyText: {
    fontSize: 16,
    color: '#c8d9f0',
    lineHeight: 26,
    marginBottom: 32,
  },
  modalMeta: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.055)',
    paddingTop: 20,
    gap: 4,
  },
  modalAuthor: {
    fontFamily: Fonts.serifItalic,
    fontSize: 14,
    color: '#8fa3be',
  },
  modalDate: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: '#586a7f',
  },
});



