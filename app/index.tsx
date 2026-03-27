import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

const COLORS = {
  background: '#FAFAF9',
  headerBg: '#F7F3EF',
  buttonBg: '#936750',
  buttonTertiary: '#78716C',
  textPrimary: '#292524',
};

export default function EntryScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.centeredContent}>
        
        <Link href="/moodtracker1" asChild>
          <TouchableOpacity style={styles.navButton}>
            <Text style={styles.navButtonText}>Mood Tracker 1</Text>
          </TouchableOpacity>
        </Link>

        <View style={styles.spacer} />
        
        <Link href="/moodtracker2" asChild>
          <TouchableOpacity style={styles.navButton}>
            <Text style={styles.navButtonText}>Mood Tracker 2</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centeredContent: {
    width: width * 0.85,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButton: {
    width: '100%',
    height: 60,
    backgroundColor: COLORS.buttonBg,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  navButtonText: {
    fontSize: 18,
    fontFamily: 'Urbanist-SemiBold',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  spacer: {
    height: 24,
  },
});
