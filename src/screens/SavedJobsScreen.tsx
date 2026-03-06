import React, { useContext } from "react";
import { FlatList, SafeAreaView, Text, View } from "react-native";
import JobCard from "../components/Jobcard";
import { JobContext } from "../context/JobContext";
import { useTheme } from "../context/ThemeContext";
import { styles } from "./SavedJobsScreen.styles";

const SavedJobsScreen = () => {
  const { savedJobs } = useContext(JobContext);
  const { colors } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={savedJobs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <JobCard job={item} source="saved" />}
        contentContainerStyle={styles.listContent}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerWrap}>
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
              <Text style={[styles.title, { color: colors.text }]}>Saved jobs</Text>
              <Text style={[styles.subtitle, { color: colors.textMuted }]}>
                Apply or remove jobs from your saved list.
              </Text>
              <View style={styles.heroMetaRow}>
                <View style={[styles.heroPill, { backgroundColor: colors.primarySoft }]}>
                  <Text style={[styles.heroPillText, { color: colors.primary }]}>
                    {savedJobs.length} saved role{savedJobs.length === 1 ? "" : "s"}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View
            style={[
              styles.emptyWrap,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No saved jobs yet</Text>
            <Text style={[styles.emptyText, { color: colors.textMuted }]}>
              Save jobs from Job Finder so they appear here.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default SavedJobsScreen;
