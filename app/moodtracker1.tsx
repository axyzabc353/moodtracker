import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const COLORS = {
  background: '#FAFAF9', // Matches card background color as requested
  headerBg: '#F7F3EF',
  buttonBg: '#936750', // Warm copper brown
  textPrimary: '#292524', // Near black for section titles
  textSecondary: '#57534E', // Body gray
  textAction: '#926247', // Brownish action text
  textTertiary: '#A09894',
};

export default function MoodTrackerScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="dark" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent} style={{ flex: 1 }}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatarContainer}>
              <Image
                source={require('../assets/images/profile.svg')}
                style={styles.avatarImg}
                contentFit="cover"
              />
            </View>
          </View>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>My Mood</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.notificationBtn}>
              <Image
                source={require('../assets/images/notifications bell.svg')}
                style={styles.notificationIcon}
                contentFit="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Main Mood Banner */}
        <View style={styles.moodBanner}>
          <View style={styles.moodCenterContainer}>
            <Image
              source={require('../assets/images/happy.svg')}
              style={styles.mainMoodIcon}
              contentFit="contain"
            />
          </View>
          <View style={styles.textArea}>
            <Text style={styles.moodTitle}>Happy</Text>
            <Text style={styles.moodLogged}>Logged today at 10:22 AM</Text>
            <Text style={styles.moodInsight}>You are more joyful than usual</Text>
          </View>
        </View>

        {/* Divider Frame (375x72) */}
        <View style={styles.dividerFrame}>
          <View style={styles.ellipseDivider} />
          <TouchableOpacity style={styles.fab}>
            <Ionicons name="add" size={32} color="white" />
          </TouchableOpacity>
        </View>

        {/* Cards Section */}
        <View style={styles.whiteSection}>
          <View style={styles.cardsContainer}>

            {/* Journal Insight Card */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Journal Insight</Text>
            </View>
            <TouchableOpacity style={styles.cardRow}>
              <View style={styles.cardLeftArea}>
                <View style={styles.cardBodyContainer}>
                  <Text style={styles.cardBodyText}>Let's log your first mood to see your mood insights!</Text>
                </View>
                <View style={styles.cardActionRow}>
                  <Text style={styles.cardActionText}>Log First Mood</Text>
                  <Image
                    source={require('../assets/images/pencil-1.svg')}
                    style={styles.pencilIcon}
                    contentFit="contain"
                  />
                </View>
              </View>
              <View style={styles.cardRightArea}>
                <Image
                  source={require('../assets/images/journalinsight.svg')}
                  style={styles.cardImageIllustration}
                  contentFit="cover"
                />
              </View>
            </TouchableOpacity>

            {/* Mood History Large Card */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Mood History</Text>
            </View>
            <View style={styles.cardLarge}>
              <View style={styles.historyIllustrationFrame}>
                <Image
                  source={require('../assets/images/moodhistory.svg')}
                  style={styles.historyIllustrationNested}
                  contentFit="contain"
                />
              </View>
              <View style={styles.historyBodyContainer}>
                <Text style={styles.historyEmptyText}>
                  You don't have enough data to show your history. Let's log your first mood to see this.
                </Text>
              </View>
              <View style={styles.dividerLine} />
              <TouchableOpacity style={styles.historyBtn}>
                <Text style={styles.historyActionText}>Write Journal</Text>
                <Ionicons name="add" size={20} color={COLORS.textAction} />
              </TouchableOpacity>
            </View>

            {/* Calendar Mood History Card */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Mood History</Text>
            </View>
            <View style={styles.cardCalendar}>
              <View style={styles.calendarHeaderBar}>
                <View style={styles.calendarLeftPart}>
                  <Text style={styles.calendarCountLarge}>0/31</Text>
                  <Text style={styles.calendarSubText}>Moods logged this month</Text>
                </View>
                <TouchableOpacity style={styles.calendarPlusBtn}>
                  <Ionicons name="add" size={24} color="#57534E" />
                </TouchableOpacity>
              </View>
              <View style={styles.calendarBody}>
                <View style={styles.calendarDaysHeader}>
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                    <Text key={day} style={styles.calendarDayLabel}>{day}</Text>
                  ))}
                </View>
                <View style={styles.calendarGrid}>
                  {/* Row 1: 30, 31 (grayed) + 1, 2, 3, 4, 5 */}
                  {[30, 31, 1, 2, 3, 4, 5].map((day, i) => (
                    <View key={i} style={styles.calendarDateCell}>
                      <Text style={[styles.calendarDateText, i < 2 && styles.calendarDateGrayed]}>{day}</Text>
                      <View style={styles.calendarDateCircle} />
                    </View>
                  ))}
                  {/* Row 2: 6 to 12 */}
                  {[6, 7, 8, 9, 10, 11, 12].map((day, i) => (
                    <View key={i} style={styles.calendarDateCell}>
                      <Text style={styles.calendarDateText}>{day}</Text>
                      <View style={styles.calendarDateCircle} />
                    </View>
                  ))}
                  {/* Row 3: 13 to 19 */}
                  {[13, 14, 15, 16, 17, 18, 19].map((day, i) => (
                    <View key={i} style={styles.calendarDateCell}>
                      <Text style={styles.calendarDateText}>{day}</Text>
                      <View style={styles.calendarDateCircle} />
                    </View>
                  ))}
                  {/* Row 4: 20 to 26 */}
                  {[20, 21, 22, 23, 24, 25, 26].map((day, i) => (
                    <View key={i} style={styles.calendarDateCell}>
                      <Text style={styles.calendarDateText}>{day}</Text>
                      <View style={styles.calendarDateCircle} />
                    </View>
                  ))}
                  {/* Row 5: 27 to 31 + 1, 2 (grayed) */}
                  {[27, 28, 29, 30, 31, 1, 2].map((day, i) => (
                    <View key={i} style={styles.calendarDateCell}>
                      <Text style={[styles.calendarDateText, i > 4 && styles.calendarDateGrayed]}>{day}</Text>
                      <View style={styles.calendarDateCircle} />
                    </View>
                  ))}
                </View>
              </View>
            </View>

            {/* Reminder Card */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Reminder</Text>
            </View>
            <TouchableOpacity style={styles.cardRow}>
              <View style={styles.cardLeftArea}>
                <View style={styles.cardBodyContainer}>
                  <Text style={styles.cardBodyText}>You don't have any mood reminders yet. Let's set up your reminder.</Text>
                </View>
                <View style={styles.cardActionRow}>
                  <Text style={styles.cardActionText}>Set Reminder</Text>
                  <Image
                    source={require('../assets/images/alarm.svg')}
                    style={styles.cardActionIcon}
                    contentFit="contain"
                  />
                </View>
              </View>
              <View style={styles.cardRightArea}>
                <Image
                  source={require('../assets/images/reminder.svg')}
                  style={styles.cardImageIllustration}
                  contentFit="cover"
                />
              </View>
            </TouchableOpacity>

            {/* Mood Goal Card */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Mood Goal</Text>
            </View>
            <TouchableOpacity style={styles.cardRow}>
              <View style={styles.cardLeftArea}>
                <View style={styles.cardBodyContainer}>
                  <Text style={styles.cardBodyText}>You haven't set up any mood goal. Let's set it up now!</Text>
                </View>
                <View style={styles.cardActionRow}>
                  <Text style={styles.cardActionText}>Log First Mood</Text>
                  <Image
                    source={require('../assets/images/arrow-right.svg')}
                    style={styles.cardActionIcon}
                    contentFit="contain"
                  />
                </View>
              </View>
              <View style={styles.cardRightArea}>
                <Image
                  source={require('../assets/images/moodgoal.svg')}
                  style={styles.cardImageIllustration}
                  contentFit="cover"
                />
              </View>
            </TouchableOpacity>
            <View style={styles.spacer38} />

            {/* AI Recommendations */}
            <View style={styles.sectionHeaderAI}>
              <View style={styles.aiHeaderLeft}>
                <Image
                  source={require('../assets/images/sparkle-2.svg')}
                  style={styles.aiSparkleIcon}
                  contentFit="contain"
                />
                <Text style={styles.sectionTitle}>AI Recommendations</Text>
              </View>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.horizontalScroll}
              contentContainerStyle={styles.scrollContainer}
            >
              <View style={styles.recommendationCard}>
                <Image
                  source={require('../assets/images/image1.svg')}
                  style={styles.recommendationImg}
                  contentFit="cover"
                />
                <View style={styles.recommendationTag}>
                  <Text style={styles.tagText}>Mood</Text>
                </View>
                <View style={styles.recommendationTitleArea}>
                  <Text style={styles.recommendationTitle} numberOfLines={2}>
                    The heart rate secret: what it reveals about ou..
                  </Text>
                </View>
              </View>

              <View style={styles.recommendationCard}>
                <Image
                  source={require('../assets/images/image2.svg')}
                  style={styles.recommendationImg}
                  contentFit="cover"
                />
                <View style={styles.recommendationTag}>
                  <Text style={styles.tagText}>Mood</Text>
                </View>
                <View style={styles.recommendationTitleArea}>
                  <Text style={styles.recommendationTitle} numberOfLines={2}>
                    How To Monitor Heartrate Correctly
                  </Text>
                </View>
              </View>
            </ScrollView>

            <View style={styles.footerCenteringContainer}>
              <View style={styles.paginationDots}>
                <View style={styles.dot} />
                <View style={[styles.dot, styles.activeDot]} />
                <View style={styles.dot} />
                <View style={styles.dot} />
              </View>

              <View style={styles.spacer24} />

              {/* Home Indicator */}
              <View style={styles.homeIndicatorContainer}>
                <View style={styles.homeIndicator} />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.headerBg,
  },
  scrollContent: {
    backgroundColor: COLORS.headerBg,
  },
  statusBarSim: {
    width: 375, // Fill 375
    height: 44, // 44 hug
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    backgroundColor: COLORS.headerBg, // #F7F3EF
    alignSelf: 'center', // Maintain center alignment
  },
  statusLeft: {
    justifyContent: 'center',
  },
  statusTimeText: {
    fontSize: 15,
    fontFamily: 'Urbanist-Bold',
    color: '#292524',
  },
  statusRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusIcon: {
    marginLeft: 4,
  },
  header: {
    width: '100%',
    alignSelf: 'center',
    height: 56,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Switch to center for better title positioning
    backgroundColor: COLORS.headerBg,
  },
  headerLeft: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitleContainer: { // Created a container for the title to help centering
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerRight: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  headerTitle: {
    width: 239, // Fill 239
    height: 22, // Hug 22
    textAlign: 'center',
    fontSize: 16,
    fontFamily: 'Urbanist-SemiBold',
    lineHeight: 22,
    letterSpacing: 0,
    color: '#2D2D2D',
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  notificationBtn: {
    width: 40,
    height: 40,
  },
  notificationIcon: {
    width: '100%',
    height: '100%',
  },
  moodCenterContainer: {
    width: 96,
    height: 96,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainMoodIcon: {
    width: 96,
    height: 96,
  },
  moodBanner: {
    width: '100%',
    backgroundColor: COLORS.headerBg,
    alignItems: 'center',
    paddingTop: 32, // Space of 32 above SVG
  },
  textArea: {
    width: 343, // Fill 343
    height: 122, // Hug 122
    marginTop: 32, // Space of 32 below SVG
    marginBottom: 0,
    alignItems: 'center',
    justifyContent: 'flex-start', // Align to top to manually space gaps
  },
  moodTitle: {
    fontSize: 36, // Heading-md
    fontFamily: 'Urbanist-Bold',
    fontWeight: '700',
    color: '#533630',
    lineHeight: 44,
    letterSpacing: -0.5,
    marginBottom: 12,
  },
  moodLogged: {
    fontSize: 20, // Text xl/Medium
    fontFamily: 'Urbanist-Medium',
    fontWeight: '500',
    color: '#57534E',
    lineHeight: 28,
    letterSpacing: -0.25,
    marginBottom: 12,
  },
  moodInsight: {
    fontSize: 16, // Paragraph/md
    fontFamily: 'Urbanist-Regular',
    fontWeight: '400',
    color: '#57534E', // Or similar if not specified
    lineHeight: 26,
    letterSpacing: 0,
  },
  dividerFrame: {
    width: 375, // Fill 375
    height: 72, // Hug 72
    marginTop: 32, // Space of 32 between text and this frame
    backgroundColor: COLORS.headerBg, // Matches the banner
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'visible',
  },
  ellipseDivider: {
    position: 'absolute',
    top: 36, // Centered on the 72px frame height
    width: width * 3, // Increased width to ensure edges don't flatten
    height: width * 3,
    borderRadius: (width * 3) / 2, // Half the width for perfect roundness
    backgroundColor: COLORS.background,
    alignSelf: 'center',
  },
  fab: {
    zIndex: 10,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.buttonBg,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'flex',
    padding: 0,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  whiteSection: {
    backgroundColor: COLORS.background,
    width: width,
    paddingTop: 0,
    alignItems: 'center',
  },
  cardsContainer: {
    paddingHorizontal: 0, // Let the 16px margins on the card handle alignment
    paddingBottom: 20,
    width: '100%',
  },
  sectionHeader: {
    width: 375,
    maxWidth: '100%',
    alignSelf: 'center',
    height: 38,
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
    justifyContent: 'center',
  },
  sectionHeaderAI: {
    width: 375,
    maxWidth: '100%',
    alignSelf: 'center',
    height: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 24,
  },
  aiHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiSparkleIcon: {
    width: 24, // 24x24 hug
    height: 24,
    marginRight: 6,
  },
  seeAllText: {
    fontSize: 14,
    fontFamily: 'Urbanist-SemiBold',
    lineHeight: 20,
    color: '#926247',
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Urbanist-SemiBold',
    lineHeight: 22,
    color: COLORS.textPrimary, // #292524
  },
  cardRow: {
    width: 343, // Fill 343
    height: 108, // Hug 108
    flexDirection: 'row',
    backgroundColor: '#FAFAF9', // Updated background color
    borderRadius: 24,
    marginHorizontal: 16,
    alignSelf: 'center', // Center it perfectly in the container
    borderWidth: 1,
    borderColor: '#D6D3D1', // Updated border color
    overflow: 'hidden', // Ensures image flush to 108 height
  },
  cardLeftArea: {
    width: 215, // Fill 215
    height: 108, // Hug 108
    padding: 16, // Padding of 16 each side
    justifyContent: 'flex-start',
  },
  cardBodyContainer: {
    width: 183, // Fill 183
    height: 44, // Hug 44
    marginBottom: 12, // Gap of 12 between texts
  },
  cardBodyText: {
    fontSize: 14,
    fontFamily: 'Urbanist-Regular',
    lineHeight: 22,
    color: COLORS.textSecondary,
  },
  cardActionRow: {
    width: 120, // Hug 120
    height: 20, // Hug 20
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  cardActionText: {
    fontSize: 14,
    fontFamily: 'Urbanist-SemiBold',
    lineHeight: 20,
    color: COLORS.textAction,
    marginRight: 0,
  },
  pencilIcon: {
    width: 20,
    height: 20,
  },
  cardActionIcon: {
    width: 20, // 20x20 hug
    height: 20,
    marginLeft: 9, // Even tighter gap as requested
  },
  cardRightArea: {
    width: 128,
    height: 108,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardImageIllustration: {
    width: 128,
    height: 108,
  },
  cardLarge: {
    width: 343, // Fill 343
    height: 327, // Hug 327
    backgroundColor: '#FAFAF9', // Updated background color
    borderRadius: 24,
    marginHorizontal: 16,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#D6D3D1', // Updated border color
    padding: 16, // 16 inside too in all four direction
    alignItems: 'center',
  },
  historyIllustrationFrame: {
    width: 311, // Fill 311
    height: 182, // Fixed 182 height
    justifyContent: 'center', // Locks centers vertically
    alignItems: 'center', // Locks centers horizontally
    overflow: 'visible', // Let the image flow outside the frame as requested
  },
  historyIllustrationNested: {
    width: 256, // Hug 256
    height: 256, // Hug 256
  },
  historyBodyContainer: {
    marginTop: 16, // Space of 16
    marginBottom: 16, // Space of 16 again before divider
    width: 311,
    height: 44, // 2 lines of 22 line-height
    justifyContent: 'center',
  },
  historyEmptyText: {
    fontSize: 14,
    fontFamily: 'Urbanist-Regular',
    lineHeight: 22,
    color: '#57534E',
    textAlign: 'center',
  },
  dividerLine: {
    width: '100%',
    height: 1,
    backgroundColor: '#D6D3D1', // Matches border color
    marginBottom: 16, // Space of 16 again
  },
  historyBtn: {
    width: 150, // Hug 150 (estimated to center button + icon)
    height: 20, // Hug 20
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyActionText: {
    fontSize: 14,
    fontFamily: 'Urbanist-SemiBold',
    lineHeight: 20,
    color: COLORS.textAction, // #926247
    marginRight: 4,
  },
  cardCalendar: {
    width: 343, // Fill 343
    // Removed fixed height: 382 to resolve Row 5 clipping
    backgroundColor: '#FAFAF9',
    borderRadius: 24,
    marginHorizontal: 16,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#D6D3D1',
    overflow: 'hidden',
  },
  calendarHeaderBar: {
    flexDirection: 'row',
    paddingVertical: 12, // Padding 12 up down
    paddingHorizontal: 16, // 16 left right
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#D6D3D1',
  },
  calendarLeftPart: {
    width: 247, // 247 fill
    height: 56, // 56 hug
    justifyContent: 'center',
  },
  calendarCountLarge: {
    width: 247,
    height: 32,
    fontSize: 24,
    fontFamily: 'Urbanist-Bold',
    lineHeight: 32,
    letterSpacing: -0.25,
    color: '#292524',
  },
  calendarSubText: {
    width: 247,
    height: 20,
    marginTop: 4, // Space in between up and below is 4 hug
    fontSize: 14,
    fontFamily: 'Urbanist-Regular',
    lineHeight: 20,
    color: '#57534E',
  },
  calendarPlusBtn: {
    width: 48, // 48 hug
    height: 48, // 48 hug
    borderRadius: 24,
    backgroundColor: '#FAFAF9',
    marginLeft: 16, // Space of 16 on the right side of the left div
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D6D3D1',
  },
  calendarBody: {
    padding: 16, // Padding of 16 each side
    flex: 1,
  },
  calendarDaysHeader: {
    width: 311, // Fill 311
    height: 22, // Hug 22
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8, // Space of 8 below
  },
  calendarDayLabel: {
    width: 44, // Each day matches box width for alignment
    textAlign: 'center',
    fontSize: 14,
    fontFamily: 'Urbanist-SemiBold',
    lineHeight: 20,
    color: '#292524',
  },
  calendarGrid: {
    width: 311,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  calendarDateCell: {
    width: 44, // 44 hug
    height: 64, // 64 hug
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  calendarDateText: {
    fontSize: 14,
    fontFamily: 'Urbanist-Medium',
    lineHeight: 20,
    color: '#292524',
    marginBottom: 4,
  },
  calendarDateGrayed: {
    color: '#D6D3D1', // Specified for disabled dates
  },
  calendarDateCircle: {
    width: 24, // 24x24 hug
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FAFAF9', // Color fill FAFAF9
    borderWidth: 1,
    borderColor: '#E7E5E4', // Stroke E7E5E4
  },
  spacer38: {
    height: 38, // Fixed 38px space
    width: '100%',
  },
  horizontalScroll: {
    marginTop: 10,
    width: '100%',
  },
  scrollContainer: {
    paddingHorizontal: 16, // Left and right outside space of 16
  },
  recommendationCard: {
    width: 240, // 240 hug
    height: 320, // 320 hug
    backgroundColor: '#FAFAF9', // Matching card background
    borderRadius: 24,
    marginRight: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#D6D3D1',
  },
  recommendationImg: {
    width: 240, // 240 fill
    height: 240, // 240 fill
  },
  recommendationTag: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#E7E5E4',
  },
  tagText: {
    fontSize: 12,
    fontFamily: 'Urbanist-Medium',
    color: '#292524',
  },
  recommendationTitleArea: {
    width: 240,
    height: 80, // 80 hug
    padding: 16, // Space inside for the text
    justifyContent: 'center',
  },
  recommendationTitle: {
    fontSize: 18,
    fontFamily: 'Urbanist-SemiBold',
    lineHeight: 24,
    color: '#292524', // 292524 color
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 16,
  },
  dot: {
    width: 16,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 4,
  },
  activeDot: {
    width: 38,
    backgroundColor: '#9BB167',
  },
  homeIndicatorContainer: {
    width: 375, // Fill 375
    height: 34, // 34 hug
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  homeIndicator: {
    width: 134,
    height: 5,
    borderRadius: 100,
    backgroundColor: '#292524', // 292524 color
  },
  spacer24: {
    height: 24,
  },
  footerCenteringContainer: {
    width: 375, // Perfect frame width
    alignItems: 'center', // Horizontal centering
    alignSelf: 'center', // Center self within parent
  },
  footerBaseFrame: {
    width: 375, // Fill 375
    height: 44, // 44 hug requested (as per status area image)
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#F7F3EF', // Signature footer background
    alignSelf: 'center',
  },
});
