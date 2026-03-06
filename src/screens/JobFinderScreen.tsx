import React, { useContext, useDeferredValue, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  Text,
  View,
} from "react-native";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import SearchBar from "../components/SearchBar";
import JobCard from "../components/Jobcard";
import { JobContext } from "../context/JobContext";
import { useTheme } from "../context/ThemeContext";
import { RootStackParamList } from "../navigation/types";
import { clampSearchInput, normalizeSearchQuery } from "../utils/validations";
import { styles } from "./JobFinderScreen.styles";
import { mapApiJobs, matchesTitleQuery } from "../utils/jobs";

const JobFinderScreen = () => {
  const { jobs, setJobs } = useContext(JobContext);
  const { mode, colors, toggleTheme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [searchInput, setSearchInput] = useState("");
  const normalizedSearchQuery = useMemo(() => normalizeSearchQuery(searchInput), [searchInput]);
  const deferredSearchQuery = useDeferredValue(normalizedSearchQuery);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchJobs(controller.signal);
    return () => controller.abort();
  }, []);

  const fetchJobs = async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      const response = await axios.get("https://empllo.com/api/v1", { signal });
      const jobArray = response?.data?.jobs;

      if (!Array.isArray(jobArray)) {
        console.warn("Jobs payload is not an array.");
        return;
      }

      setJobs(mapApiJobs(jobArray));
    } catch (error) {
      if (axios.isCancel(error)) {
        return;
      }
      console.error("Failed to fetch jobs:", error);
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  };

  const filteredJobs = useMemo(
    () => jobs.filter((job) => matchesTitleQuery(job.title || "", deferredSearchQuery)),
    [jobs, deferredSearchQuery]
  );

  const header = (
    <View style={styles.headerWrap}>
      <View style={styles.topBar}>
        <Text style={[styles.topBarTitle, { color: colors.text }]}>Job Finder</Text>
        <View style={styles.topBarActions}>
          <Pressable
            onPress={() => navigation.navigate("SavedJobs")}
            style={({ pressed }) => [
              styles.topActionBtn,
              { borderColor: colors.border, backgroundColor: colors.surface },
              pressed && styles.topActionBtnPressed,
            ]}
            hitSlop={6}
          >
            <Text style={[styles.topActionText, { color: colors.primary }]}>Saved Jobs</Text>
          </Pressable>
          <Pressable
            onPress={toggleTheme}
            style={({ pressed }) => [
              styles.topActionBtn,
              styles.iconActionBtn,
              { borderColor: colors.border, backgroundColor: colors.surface },
              pressed && styles.topActionBtnPressed,
            ]}
            hitSlop={6}
          >
            <Text style={[styles.topActionText, { color: colors.text }]}>
              {mode === "light" ? "\u263E" : "\u2600"}
            </Text>
          </Pressable>
        </View>
      </View>
      <View
        style={[
          styles.heroCard,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            shadowColor: colors.shadow,
          },
        ]}
      >
        <Text style={[styles.secondaryTitle, { color: colors.text }]}>Roles made for you</Text>
        <Text style={[styles.topBarSubtitle, { color: colors.textMuted }]}>
          Search, save, and apply faster.
        </Text>
        <SearchBar
          value={searchInput}
          onChangeText={(value) => setSearchInput(clampSearchInput(value, 80))}
        />
        <View style={styles.heroMetaRow}>
          <View style={[styles.heroPill, { backgroundColor: colors.primarySoft }]}>
            <Text style={[styles.heroPillText, { color: colors.primary }]}>
              {filteredJobs.length} role{filteredJobs.length === 1 ? "" : "s"} available
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {loading ? (
        <View style={styles.centerWrap}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.textMuted }]}>
            Loading opportunities...
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredJobs}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <JobCard job={item} source="finder" />}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={5}
          removeClippedSubviews
          ListHeaderComponent={header}
          ListEmptyComponent={
            <View
              style={[
                styles.emptyWrap,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.emptyTitle, { color: colors.text }]}>No jobs found</Text>
              <Text style={[styles.emptyText, { color: colors.textMuted }]}>Try a different keyword for better results.</Text>
            </View>
          }
          contentContainerStyle={styles.listContent}
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
          decelerationRate="fast"
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

export default JobFinderScreen;
