import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Modal,
  TextInput,
  ScrollView,
  Dimensions,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router, useFocusEffect } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Fonts } from '@/constants/theme';
import { apiFetch, getUserSession, parseApiError, UserSession } from '@/utils/api';

const { width } = Dimensions.get('window');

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

interface Echo {
  id: string;
  author_display_name: string;
  author_username: string;
  body: string;
  created_at: number;
}

export default function SanctuaryScreen() {
  const [session, setSession] = useState<UserSession | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  
  // Modal State
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [echoes, setEchoes] = useState<Echo[]>([]);
  const [loadingEchoes, setLoadingEchoes] = useState(false);
  const [newEcho, setNewEcho] = useState('');
  const [submittingEcho, setSubmittingEcho] = useState(false);

  // Load user session and posts whenever screen comes into focus
  useFocusEffect(
    useCallback(() => {
      const init = async () => {
        const user = await getUserSession();
        setSession(user);
        fetchFeed(user);
      };
      init();
    }, [activeFilter])
  );

  const fetchFeed = async (currentUser = session) => {
    try {
      let url = '/api/posts';
      if (activeFilter === 'saved') {
        url = '/api/posts?bookmarked=true';
      }
      
      const response = await apiFetch(url);
      if (response.ok) {
        const data = await response.json();
        // Apply local category filters if not 'all' or 'saved'
        let filtered = data.posts || [];
        if (activeFilter !== 'all' && activeFilter !== 'saved') {
          filtered = filtered.filter((p: Post) => p.category === activeFilter);
        }
        setPosts(filtered);
      }
    } catch (err) {
      console.error('Failed to load Sanctuary feed:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    fetchFeed();
  };

  const triggerHaptic = (style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Light) => {
    Haptics.impactAsync(style);
  };

  const handleToggleLike = async (post: Post) => {
    if (!session) {
      triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);
      router.push('/auth');
      return;
    }

    triggerHaptic(Haptics.ImpactFeedbackStyle.Light);

    // Optimistic update
    setPosts(prev =>
      prev.map(p =>
        p.id === post.id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
    if (selectedPost && selectedPost.id === post.id) {
      setSelectedPost(prev => prev ? { ...prev, liked: !prev.liked, likes: prev.liked ? prev.likes - 1 : prev.likes + 1 } : null);
    }

    try {
      const response = await apiFetch('/api/likes', {
        method: 'POST',
        body: JSON.stringify({ postId: post.id })
      });
      if (!response.ok) {
        // Revert on error
        fetchFeed();
      }
    } catch (err) {
      console.error('Error toggling like:', err);
      fetchFeed();
    }
  };

  const handleToggleBookmark = async (post: Post) => {
    if (!session) {
      triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);
      router.push('/auth');
      return;
    }

    triggerHaptic(Haptics.ImpactFeedbackStyle.Light);

    // Optimistic update
    setPosts(prev =>
      prev.map(p => (p.id === post.id ? { ...p, bookmarked: !p.bookmarked } : p))
    );
    if (selectedPost && selectedPost.id === post.id) {
      setSelectedPost(prev => prev ? { ...prev, bookmarked: !prev.bookmarked } : null);
    }

    try {
      const response = await apiFetch('/api/bookmarks', {
        method: 'POST',
        body: JSON.stringify({ postId: post.id })
      });
      if (response.ok) {
        if (activeFilter === 'saved') {
          // Instantly filter out if on Saved Library tab
          setPosts(prev => prev.filter(p => p.id !== post.id));
        }
      } else {
        fetchFeed();
      }
    } catch (err) {
      console.error('Error toggling bookmark:', err);
      fetchFeed();
    }
  };

  const handleOpenPost = async (post: Post) => {
    triggerHaptic(Haptics.ImpactFeedbackStyle.Light);
    setSelectedPost(post);
    setDetailModalVisible(true);
    setEchoes([]);
    setLoadingEchoes(true);

    try {
      const response = await apiFetch(`/api/comments?postId=${post.id}`);
      if (response.ok) {
        const data = await response.json();
        setEchoes(data.comments || []);
      }
    } catch (err) {
      console.error('Failed to load comments:', err);
    } finally {
      setLoadingEchoes(false);
    }
  };

  const handleSubmitEcho = async () => {
    if (!session) {
      router.push('/auth');
      return;
    }

    if (!newEcho.trim() || !selectedPost) return;

    setSubmittingEcho(true);
    triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const response = await apiFetch('/api/comments', {
        method: 'POST',
        body: JSON.stringify({
          postId: selectedPost.id,
          body: newEcho.trim()
        })
      });

      if (response.ok) {
        setNewEcho('');
        // Reload echoes
        const freshResponse = await apiFetch(`/api/comments?postId=${selectedPost.id}`);
        if (freshResponse.ok) {
          const freshData = await freshResponse.json();
          setEchoes(freshData.comments || []);
        }
      } else {
        alert(await parseApiError(response, 'Failed to whisper echo.'));
      }
    } catch (err) {
      console.error('Error submitting echo:', err);
    } finally {
      setSubmittingEcho(false);
    }
  };

  const getThemeGradient = (theme: string) => {
    switch (theme) {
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
      case 'font-typewriter':
        return Fonts.typewriter;
      case 'font-gothic':
        return Fonts.serifItalic;
      case 'font-serif':
      default:
        return Fonts.serif;
    }
  };

  const getMoodEmoji = (mood: string) => {
    switch (mood) {
      case 'fog': return '🌫️';
      case 'drizzle': return '🌧️';
      case 'dusk': return '🌆';
      case 'wind': return '🍃';
      case 'night': return '🌙';
      default: return '';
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

  const renderBackdropOverlay = (backdrop: string) => {
    if (!backdrop || backdrop === 'none') return null;

    // We render subtle decorations
    return (
      <View style={styles.backdropOverlay}>
        {backdrop === 'raindrops' && (
          <Text style={styles.backdropGlyphs}>🌧️ 🌧️ 🌧️</Text>
        )}
        {backdrop === 'stars' && (
          <Text style={styles.backdropGlyphs}>★   ★   ★</Text>
        )}
        {backdrop === 'fog' && (
          <Text style={styles.backdropGlyphs}>🌫️  🌫️</Text>
        )}
        {backdrop === 'leaves' && (
          <Text style={styles.backdropGlyphs}>🍂  🍁  🍂</Text>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header Bar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => { triggerHaptic(); fetchFeed(); }}>
          <Text style={styles.headerLogo}>Raven House</Text>
        </TouchableOpacity>
        
        <View style={styles.headerActions}>
          {session ? (
            <TouchableOpacity
              style={styles.profileBadge}
              onPress={() => { triggerHaptic(); router.push('/profile'); }}
            >
              <View style={styles.avatarIconPlaceholder}>
                <Ionicons name="person" size={16} color="#a594f9" />
              </View>
              <Text style={styles.profileName} numberOfLines={1}>{session.displayName}</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.loginBtn}
              onPress={() => { triggerHaptic(); router.push('/auth'); }}
            >
              <Text style={styles.loginBtnText}>Enter House</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Horizontal Bar */}
      <View style={styles.filterBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {[
            { id: 'all', label: 'All Sanctuary' },
            { id: 'poetry', label: 'Poetry' },
            { id: 'journal', label: 'Journals' },
            { id: 'creation', label: 'Thoughts' },
            ...(session ? [{ id: 'saved', label: 'Saved Library' }] : [])
          ].map(filter => (
            <TouchableOpacity
              key={filter.id}
              style={[styles.filterBtn, activeFilter === filter.id && styles.filterBtnActive]}
              onPress={() => { triggerHaptic(); setActiveFilter(filter.id); setLoading(true); }}
            >
              <Text style={[styles.filterBtnText, activeFilter === filter.id && styles.filterBtnTextActive]}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Sanctuary Feed Grid/List */}
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#a594f9" />
          <Text style={styles.loadingText}>Quietly gathering thoughts...</Text>
        </View>
      ) : posts.length === 0 ? (
        <View style={styles.centered}>
          <Ionicons name="library-outline" size={48} color="#586a7f" />
          <Text style={styles.emptyText}>
            {activeFilter === 'saved'
              ? 'Your saved library of whispers is empty.'
              : 'No expressions have been released into this room yet.'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor="#a594f9"
              colors={['#a594f9']}
            />
          }
          renderItem={({ item }) => (
            <TouchableOpacity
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
                {renderBackdropOverlay(item.backdrop || '')}

                <View style={styles.cardHeader}>
                  <Text style={styles.cardCategory}>
                    {item.category.toUpperCase()} {item.mood ? `· ${getMoodEmoji(item.mood)} ${item.mood}` : ''}
                  </Text>
                  <Text style={styles.cardTime}>{formatTime(item.created_at)}</Text>
                </View>

                <Text style={styles.cardTitle}>{item.title}</Text>
                
                <Text
                  style={[styles.cardBody, { fontFamily: getCardFont(item.font) }]}
                  numberOfLines={4}
                >
                  {item.body}
                </Text>

                <View style={styles.cardFooter}>
                  <Text style={styles.cardAuthor}>By {item.author_display_name}</Text>
                  
                  <View style={styles.cardActions}>
                    <TouchableOpacity
                      style={styles.actionBtn}
                      onPress={() => handleToggleLike(item)}
                    >
                      <Ionicons
                        name={item.liked ? 'heart' : 'heart-outline'}
                        size={18}
                        color={item.liked ? '#a594f9' : '#8fa3be'}
                      />
                      <Text style={[styles.actionCount, item.liked && styles.actionCountActive]}>
                        {item.likes}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.actionBtn}
                      onPress={() => handleToggleBookmark(item)}
                    >
                      <Ionicons
                        name={item.bookmarked ? 'bookmark' : 'bookmark-outline'}
                        size={18}
                        color={item.bookmarked ? '#e8c87a' : '#8fa3be'}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          )}
        />
      )}

      {/* Detailed Post Lightbox Modal */}
      {selectedPost && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={detailModalVisible}
          onRequestClose={() => setDetailModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              {/* Modal Drag Handle indicator */}
              <View style={styles.modalDragHandle} />

              <View style={styles.modalHeader}>
                <TouchableOpacity
                  style={styles.modalCloseBtn}
                  onPress={() => { triggerHaptic(); setDetailModalVisible(false); }}
                >
                  <Ionicons name="close" size={24} color="#eaeef5" />
                </TouchableOpacity>
                <Text style={styles.modalHeaderCategory}>
                  {selectedPost.category.toUpperCase()} {selectedPost.mood ? `· ${getMoodEmoji(selectedPost.mood)} ${selectedPost.mood}` : ''}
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
                
                <Text style={styles.modalAuthorText}>— Released by {selectedPost.author_display_name}</Text>
                <Text style={styles.modalDateText}>{new Date(selectedPost.created_at).toLocaleDateString(undefined, { dateStyle: 'long' })}</Text>

                <View style={styles.divider} />

                {/* Echoes Section */}
                <Text style={styles.echoesTitle}>Echoes of this Expression</Text>
                
                {loadingEchoes ? (
                  <ActivityIndicator size="small" color="#a594f9" style={{ marginVertical: 12 }} />
                ) : echoes.length === 0 ? (
                  <Text style={styles.emptyEchoes}>No echoes have returned yet. Whisper yours below.</Text>
                ) : (
                  <View style={styles.echoesList}>
                    {echoes.map(echo => (
                      <View key={echo.id} style={styles.echoItem}>
                        <View style={styles.echoMeta}>
                          <Text style={styles.echoAuthor}>{echo.author_display_name}</Text>
                          <Text style={styles.echoTime}>{formatTime(echo.created_at)}</Text>
                        </View>
                        <Text style={styles.echoBody}>{echo.body}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </ScrollView>

              {/* Echo Input Box */}
              {session ? (
                <View style={styles.echoInputContainer}>
                  <TextInput
                    style={styles.echoInput}
                    placeholder="Whisper an echo..."
                    placeholderTextColor="#586a7f"
                    value={newEcho}
                    onChangeText={setNewEcho}
                    multiline
                  />
                  <TouchableOpacity
                    style={[styles.echoSubmitBtn, !newEcho.trim() && styles.echoSubmitBtnDisabled]}
                    onPress={handleSubmitEcho}
                    disabled={submittingEcho || !newEcho.trim()}
                  >
                    {submittingEcho ? (
                      <ActivityIndicator size="small" color="#08090c" />
                    ) : (
                      <Ionicons name="arrow-up" size={18} color="#08090c" />
                    )}
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.echoLoginPrompt}
                  onPress={() => { setDetailModalVisible(false); router.push('/auth'); }}
                >
                  <Text style={styles.echoLoginPromptText}>Enter the House to whisper an echo</Text>
                </TouchableOpacity>
              )}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.055)',
  },
  headerLogo: {
    fontFamily: Fonts.heading,
    fontSize: 22,
    fontWeight: '700',
    color: '#eaeef5',
    letterSpacing: 0.5,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(165, 148, 249, 0.3)',
    backgroundColor: 'rgba(165, 148, 249, 0.08)',
  },
  loginBtnText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: '#a594f9',
  },
  profileBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(14, 16, 24, 0.8)',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    maxWidth: 150,
  },
  avatarIconPlaceholder: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(165, 148, 249, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  profileName: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: '#eaeef5',
  },
  filterBar: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.03)',
  },
  filterScroll: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    gap: 8,
  },
  filterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.015)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
  },
  filterBtnActive: {
    backgroundColor: 'rgba(165, 148, 249, 0.1)',
    borderColor: 'rgba(165, 148, 249, 0.25)',
  },
  filterBtnText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: '#8fa3be',
  },
  filterBtnTextActive: {
    fontFamily: Fonts.sansMedium,
    color: '#a594f9',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    fontFamily: Fonts.serif,
    fontSize: 15,
    color: '#8fa3be',
    fontStyle: 'italic',
    marginTop: 15,
  },
  emptyText: {
    fontFamily: Fonts.serif,
    fontSize: 15,
    color: '#586a7f',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 15,
    paddingHorizontal: 30,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 15,
  },
  cardWrapper: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  card: {
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    position: 'relative',
  },
  backdropOverlay: {
    position: 'absolute',
    top: 10,
    right: 15,
    opacity: 0.15,
  },
  backdropGlyphs: {
    fontSize: 13,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cardCategory: {
    fontFamily: Fonts.sansMedium,
    fontSize: 9,
    color: '#8fa3be',
    letterSpacing: 1,
  },
  cardTime: {
    fontFamily: Fonts.sans,
    fontSize: 9,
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
    color: '#8fa3be',
    lineHeight: 20,
    marginBottom: 15,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardAuthor: {
    fontFamily: Fonts.serifItalic,
    fontSize: 12,
    color: '#586a7f',
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionCount: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: '#8fa3be',
  },
  actionCountActive: {
    color: '#a594f9',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(4, 5, 8, 0.75)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#08090c',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    maxHeight: '90%',
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
  },
  modalDragHandle: {
    width: 40,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 2,
    alignSelf: 'center',
    marginVertical: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.055)',
  },
  modalCloseBtn: {
    padding: 4,
  },
  modalHeaderCategory: {
    fontFamily: Fonts.sansMedium,
    fontSize: 10,
    color: '#a594f9',
    letterSpacing: 1,
  },
  modalBookmarkBtn: {
    padding: 4,
  },
  modalScroll: {
    padding: 20,
  },
  modalTitle: {
    fontFamily: Fonts.heading,
    fontSize: 22,
    color: '#eaeef5',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalBodyText: {
    fontSize: 15,
    color: '#eaeef5',
    lineHeight: 24,
    marginBottom: 20,
  },
  modalAuthorText: {
    fontFamily: Fonts.serifItalic,
    fontSize: 13,
    color: '#8fa3be',
    textAlign: 'right',
  },
  modalDateText: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    color: '#586a7f',
    textAlign: 'right',
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.055)',
    marginVertical: 20,
  },
  echoesTitle: {
    fontFamily: Fonts.serif,
    fontSize: 16,
    color: '#eaeef5',
    marginBottom: 15,
  },
  emptyEchoes: {
    fontFamily: Fonts.serifItalic,
    fontSize: 13,
    color: '#586a7f',
    textAlign: 'center',
    marginVertical: 10,
  },
  echoesList: {
    gap: 12,
  },
  echoItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.015)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 8,
    padding: 12,
  },
  echoMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  echoAuthor: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11,
    color: '#a594f9',
  },
  echoTime: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    color: '#586a7f',
  },
  echoBody: {
    fontFamily: Fonts.serif,
    fontSize: 13,
    color: '#8fa3be',
    lineHeight: 18,
  },
  echoInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.055)',
  },
  echoInput: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    color: '#eaeef5',
    fontSize: 13,
    fontFamily: Fonts.sans,
    maxHeight: 100,
  },
  echoSubmitBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#a594f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  echoSubmitBtnDisabled: {
    backgroundColor: '#586a7f',
    opacity: 0.5,
  },
  echoLoginPrompt: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.055)',
  },
  echoLoginPromptText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: '#a594f9',
    textDecorationLine: 'underline',
  },
});

