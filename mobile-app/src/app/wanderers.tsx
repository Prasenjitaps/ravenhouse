import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Modal,
  ScrollView,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router, useFocusEffect } from 'expo-router';

import { Fonts, Spacing, MaxContentWidth } from '@/constants/theme';
import { apiFetch, getUserSession, parseApiError, UserSession } from '@/utils/api';

interface UserProfile {
  username: string;
  displayName: string;
  avatarId: string;
  level: string;
  shards: number;
  postsCount: number;
  followersCount: number;
  followingCount: number;
  joinedAt: number;
  aligned: boolean; // Is followed by the logged-in user
}

interface UserPost {
  id: string;
  title: string;
  body: string;
  category: string;
  theme: string;
  created_at: number;
}

export default function WanderersScreen() {
  const [session, setSession] = useState<UserSession | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Selected User (Memory Room) State
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [memoryRoomVisible, setMemoryRoomVisible] = useState(false);
  const [userPosts, setUserPosts] = useState<UserPost[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(false);

  // Load session
  useFocusEffect(
    React.useCallback(() => {
      getUserSession().then(setSession);
    }, [])
  );

  const triggerHaptic = (style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Light) => {
    Haptics.impactAsync(style);
  };

  const handleSearch = async () => {
    setLoading(true);
    setErrorMsg('');
    setUsers([]);
    triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const response = await apiFetch(`/api/users?q=${encodeURIComponent(searchQuery.trim())}`);
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users || []);
        if (data.users.length === 0) {
          setErrorMsg('No wandering souls found matching those coordinates.');
        }
      } else {
        setErrorMsg(await parseApiError(response, 'Failed to query coordinates.'));
      }
    } catch (err) {
      console.error('Error registry search:', err);
      setErrorMsg('Failed to reach registry database.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFollow = async (profile: UserProfile, isDetailRoom = false) => {
    if (!session) {
      triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);
      setMemoryRoomVisible(false);
      router.push('/auth');
      return;
    }

    triggerHaptic(Haptics.ImpactFeedbackStyle.Light);

    // Optimistic Update
    const updatedUsers = users.map(u => {
      if (u.username === profile.username) {
        const aligned = !u.aligned;
        const followersCount = aligned ? u.followersCount + 1 : u.followersCount - 1;
        return { ...u, aligned, followersCount };
      }
      return u;
    });
    setUsers(updatedUsers);

    if (isDetailRoom && selectedUser && selectedUser.username === profile.username) {
      setSelectedUser(prev => prev ? {
        ...prev,
        aligned: !prev.aligned,
        followersCount: !prev.aligned ? prev.followersCount + 1 : prev.followersCount - 1
      } : null);
    }

    try {
      const response = await apiFetch('/api/follows', {
        method: 'POST',
        body: JSON.stringify({ targetUsername: profile.username })
      });
      if (!response.ok) {
        // Revert on error
        handleSearch();
      }
    } catch (err) {
      console.error('Error toggling follow:', err);
      handleSearch();
    }
  };

  const handleOpenMemoryRoom = async (profile: UserProfile) => {
    triggerHaptic(Haptics.ImpactFeedbackStyle.Light);
    setSelectedUser(profile);
    setMemoryRoomVisible(true);
    setUserPosts([]);
    setLoadingPosts(true);

    try {
      // Fetch posts for this user
      // Note: Endpoint /api/posts supports ?username=XYZ to fetch another user's posts
      const response = await apiFetch(`/api/posts?username=${profile.username}`);
      if (response.ok) {
        const data = await response.json();
        setUserPosts(data.posts || []);
      }
    } catch (err) {
      console.error('Error fetching user creations:', err);
    } finally {
      setLoadingPosts(false);
    }
  };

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

  const getThemeText = (theme: string) => {
    switch (theme) {
      case 'theme-mist': return 'Mist';
      case 'theme-twilight': return 'Twilight';
      case 'theme-raven':
      default:
        return 'Raven';
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Wanderers Registry</Text>
        <Text style={styles.subtitle}>Seek other souls who have found their way to the house</Text>
      </View>

      {/* Search Input Box */}
      <View style={styles.searchBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by pen name or coordinate..."
          placeholderTextColor="#586a7f"
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          autoCorrect={false}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
          <Ionicons name="search" size={20} color="#08090c" />
        </TouchableOpacity>
      </View>

      {/* Results Feed */}
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#a594f9" />
          <Text style={styles.loadingText}>Searching celestial registries...</Text>
        </View>
      ) : errorMsg ? (
        <View style={styles.centered}>
          <Ionicons name="compass-outline" size={40} color="#586a7f" />
          <Text style={styles.errorText}>{errorMsg}</Text>
        </View>
      ) : users.length === 0 ? (
        <View style={styles.centered}>
          <Ionicons name="compass-outline" size={40} color="#586a7f" />
          <Text style={styles.initialText}>Type a pen name or coordinates to search.</Text>
        </View>
      ) : (
        <FlatList
          data={users}
          keyExtractor={item => item.username}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.userCard}
              onPress={() => handleOpenMemoryRoom(item)}
              activeOpacity={0.8}
            >
              <View style={styles.userHeader}>
                <View style={styles.avatarCircle}>
                  <Ionicons name={getAvatarIconName(item.avatarId)} size={20} color="#a594f9" />
                </View>
                <View style={styles.userInfo}>
                  <Text style={styles.displayName}>{item.displayName}</Text>
                  <Text style={styles.username}>@{item.username}</Text>
                  <Text style={styles.poeticTitle}>{item.level}</Text>
                </View>
              </View>

              <View style={styles.userStats}>
                <View style={styles.statBox}>
                  <Text style={styles.statVal}>{item.postsCount}</Text>
                  <Text style={styles.statLbl}>Creations</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statVal}>{item.followersCount}</Text>
                  <Text style={styles.statLbl}>Breezes</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statVal}>{item.followingCount}</Text>
                  <Text style={styles.statLbl}>Winds</Text>
                </View>
              </View>

              <View style={styles.cardActions}>
                <TouchableOpacity
                  style={[
                    styles.followBtn,
                    item.aligned && styles.followBtnActive
                  ]}
                  onPress={() => handleToggleFollow(item)}
                >
                  <Text
                    style={[
                      styles.followBtnText,
                      item.aligned && styles.followBtnTextActive
                    ]}
                  >
                    {item.aligned ? 'Part Wind' : 'Join Wind'}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      {/* Memory Room Modal Sheet */}
      {selectedUser && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={memoryRoomVisible}
          onRequestClose={() => setMemoryRoomVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalDragHandle} />

              <View style={styles.modalHeader}>
                <TouchableOpacity
                  style={styles.modalCloseBtn}
                  onPress={() => { triggerHaptic(); setMemoryRoomVisible(false); }}
                >
                  <Ionicons name="close" size={24} color="#eaeef5" />
                </TouchableOpacity>
                <Text style={styles.modalTitle}>Memory Room</Text>
                <TouchableOpacity
                  style={styles.headerFollowBtn}
                  onPress={() => handleToggleFollow(selectedUser, true)}
                >
                  <Ionicons
                    name={selectedUser.aligned ? 'checkmark-circle' : 'add-circle-outline'}
                    size={22}
                    color={selectedUser.aligned ? '#a594f9' : '#8fa3be'}
                  />
                </TouchableOpacity>
              </View>

              <ScrollView contentContainerStyle={styles.modalScroll}>
                {/* Profile Header Shards Card */}
                <View style={styles.profileSummary}>
                  <View style={styles.avatarLargeCircle}>
                    <Ionicons name={getAvatarIconName(selectedUser.avatarId)} size={32} color="#a594f9" />
                  </View>
                  <Text style={styles.profileDisplayName}>{selectedUser.displayName}</Text>
                  <Text style={styles.profileUsername}>@{selectedUser.username}</Text>
                  <Text style={styles.profileTitle}>{selectedUser.level}</Text>

                  <View style={styles.shardsValBox}>
                    <Text style={styles.shardsVal}>✦ {selectedUser.shards} Silver Shards</Text>
                  </View>

                  <View style={styles.profileStatsRow}>
                    <View style={styles.profileStatItem}>
                      <Text style={styles.profileStatVal}>{selectedUser.postsCount}</Text>
                      <Text style={styles.profileStatLbl}>Creations</Text>
                    </View>
                    <View style={styles.profileStatItem}>
                      <Text style={styles.profileStatVal}>{selectedUser.followersCount}</Text>
                      <Text style={styles.profileStatLbl}>Breezes Aligned</Text>
                    </View>
                    <View style={styles.profileStatItem}>
                      <Text style={styles.profileStatVal}>{selectedUser.followingCount}</Text>
                      <Text style={styles.profileStatLbl}>Winds Joined</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.divider} />

                {/* User posts list */}
                <Text style={styles.feedTitle}>Released Expressions</Text>
                
                {loadingPosts ? (
                  <ActivityIndicator size="small" color="#a594f9" style={{ marginVertical: 20 }} />
                ) : userPosts.length === 0 ? (
                  <Text style={styles.emptyFeed}>This soul has not released any words to the wind.</Text>
                ) : (
                  <View style={styles.feedList}>
                    {userPosts.map(post => (
                      <View key={post.id} style={styles.postItem}>
                        <View style={styles.postHeader}>
                          <Text style={styles.postCategory}>
                            {post.category.toUpperCase()} · {getThemeText(post.theme)}
                          </Text>
                          <Text style={styles.postDate}>
                            {new Date(post.created_at).toLocaleDateString()}
                          </Text>
                        </View>
                        <Text style={styles.postTitle}>{post.title}</Text>
                        <Text style={styles.postExcerpt} numberOfLines={4}>
                          {post.body}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}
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
  },
  searchBar: {
    flexDirection: 'row',
    padding: 15,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.015)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    borderRadius: 8,
    color: '#eaeef5',
    fontSize: 14,
    fontFamily: Fonts.sans,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchBtn: {
    width: 42,
    height: 42,
    backgroundColor: '#a594f9',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  loadingText: {
    fontFamily: Fonts.serif,
    fontSize: 14,
    color: '#8fa3be',
    fontStyle: 'italic',
    marginTop: 15,
  },
  errorText: {
    fontFamily: Fonts.serif,
    fontSize: 14,
    color: '#586a7f',
    fontStyle: 'italic',
    marginTop: 15,
    textAlign: 'center',
  },
  initialText: {
    fontFamily: Fonts.serif,
    fontSize: 14,
    color: '#586a7f',
    fontStyle: 'italic',
    marginTop: 15,
  },
  listContent: {
    padding: 15,
    gap: 15,
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
  },
  userCard: {
    backgroundColor: 'rgba(14, 16, 24, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    borderRadius: 14,
    padding: 15,
    gap: 12,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(165, 148, 249, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(165, 148, 249, 0.25)',
  },
  userInfo: {
    flex: 1,
  },
  displayName: {
    fontFamily: Fonts.sansMedium,
    fontSize: 15,
    color: '#eaeef5',
  },
  username: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: '#8fa3be',
    marginTop: 1,
  },
  poeticTitle: {
    fontFamily: Fonts.serifItalic,
    fontSize: 11,
    color: '#586a7f',
    marginTop: 2,
  },
  userStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.01)',
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.02)',
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statVal: {
    fontFamily: Fonts.sansMedium,
    fontSize: 14,
    color: '#eaeef5',
  },
  statLbl: {
    fontFamily: Fonts.sans,
    fontSize: 9,
    color: '#586a7f',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  followBtn: {
    backgroundColor: 'rgba(165, 148, 249, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(165, 148, 249, 0.25)',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 16,
  },
  followBtnActive: {
    backgroundColor: 'transparent',
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  followBtnText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: '#a594f9',
  },
  followBtnTextActive: {
    color: '#8fa3be',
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
  modalTitle: {
    fontFamily: Fonts.heading,
    fontSize: 18,
    color: '#eaeef5',
  },
  headerFollowBtn: {
    padding: 4,
  },
  modalScroll: {
    padding: 20,
  },
  profileSummary: {
    alignItems: 'center',
    backgroundColor: 'rgba(14, 16, 24, 0.72)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.055)',
    padding: 20,
  },
  avatarLargeCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(165, 148, 249, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(165, 148, 249, 0.25)',
    marginBottom: 10,
  },
  profileDisplayName: {
    fontFamily: Fonts.heading,
    fontSize: 20,
    color: '#eaeef5',
  },
  profileUsername: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: '#8fa3be',
    marginTop: 2,
  },
  profileTitle: {
    fontFamily: Fonts.serifItalic,
    fontSize: 12,
    color: '#586a7f',
    marginTop: 4,
  },
  shardsValBox: {
    backgroundColor: 'rgba(165, 148, 249, 0.06)',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 12,
    marginTop: 10,
    borderWidth: 1,
    borderColor: 'rgba(165, 148, 249, 0.15)',
  },
  shardsVal: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: '#a594f9',
  },
  profileStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.055)',
    paddingTop: 15,
  },
  profileStatItem: {
    alignItems: 'center',
  },
  profileStatVal: {
    fontFamily: Fonts.sansMedium,
    fontSize: 16,
    color: '#eaeef5',
  },
  profileStatLbl: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    color: '#586a7f',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.055)',
    marginVertical: 20,
  },
  feedTitle: {
    fontFamily: Fonts.serif,
    fontSize: 16,
    color: '#eaeef5',
    marginBottom: 15,
  },
  emptyFeed: {
    fontFamily: Fonts.serifItalic,
    fontSize: 13,
    color: '#586a7f',
    textAlign: 'center',
    marginVertical: 15,
  },
  feedList: {
    gap: 15,
  },
  postItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.015)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 10,
    padding: 15,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  postCategory: {
    fontFamily: Fonts.sansMedium,
    fontSize: 9,
    color: '#8fa3be',
    letterSpacing: 1,
  },
  postDate: {
    fontFamily: Fonts.sans,
    fontSize: 9,
    color: '#586a7f',
  },
  postTitle: {
    fontFamily: Fonts.heading,
    fontSize: 16,
    color: '#eaeef5',
    marginBottom: 6,
  },
  postExcerpt: {
    fontFamily: Fonts.serif,
    fontSize: 13,
    color: '#8fa3be',
    lineHeight: 18,
  },
});

