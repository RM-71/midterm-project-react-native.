import React, { useContext, useMemo } from "react";
import { View, Text, Pressable, Alert, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Job } from "../types/Job";
import { JobContext } from "../context/JobContext";
import { isValidUuid } from "../utils/validations";
import { useTheme } from "../context/ThemeContext";
import { styles } from "./Jobcard.styles";
import { RootStackParamList } from "../navigation/types";

interface JobCardProps {
  job: Job;
  source?: "finder" | "saved";
}

const cleanHtmlText = (text: string) =>
  text
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

const extractTags = (job: Job) => {
  const tagsFromApi = Array.isArray(job.tags)
    ? job.tags.filter((tag) => typeof tag === "string" && tag.trim().length > 0)
    : [];

  if (tagsFromApi.length > 0) {
    return tagsFromApi.slice(0, 4);
  }

  const fallback = cleanHtmlText(job.description || "")
    .split(/[,.]/)
    .map((item) => item.trim())
    .filter((item) => item.length > 2 && item.length < 24)
    .slice(0, 4);

  return fallback.length > 0 ? fallback : ["General"];
};

const JobCard = ({ job, source = "finder" }: JobCardProps) => {
  const { savedJobs, appliedJobIds, saveJob, removeJob } = useContext(JobContext);
  const { colors } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const isSaved = savedJobs.some((j) => j.id === job.id);
  const isApplied = appliedJobIds.includes(job.id);
  const tags = useMemo(() => extractTags(job), [job]);

  const handleOpenDetails = () => {
    if (!isValidUuid(job.id)) {
      return;
    }
    navigation.navigate("ApplicationForm", { job, source });
  };

  const handleRemove = () => {
    if (!isValidUuid(job.id)) {
      return;
    }
    Alert.alert("Remove Job", "Remove this job from saved jobs?", [
      { text: "Cancel", style: "cancel" },
      { text: "Remove", style: "destructive", onPress: () => removeJob(job.id) },
    ]);
  };

  return (
    <View style={styles.outerWrap}>
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            shadowColor: colors.shadow,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.08,
            shadowRadius: 20,
            elevation: 2,
          },
        ]}
      >
        <Pressable
          onPress={handleOpenDetails}
          style={({ pressed }) => [styles.tapArea, pressed && styles.tapAreaPressed]}
        >
          <View style={styles.topRow}>
            {job.logo ? (
              <Image source={{ uri: job.logo }} style={styles.logoImage} />
            ) : (
              <View style={[styles.logoFallback, { backgroundColor: colors.primarySoft }]}>
                <Text style={[styles.logoText, { color: colors.primary }]}>
                  {job.company?.charAt(0)?.toUpperCase() || "J"}
                </Text>
              </View>
            )}
            <View style={styles.companyWrap}>
              <Text numberOfLines={1} style={[styles.company, { color: colors.textMuted }]}>
                {job.company}
              </Text>
              <Text numberOfLines={2} style={[styles.title, { color: colors.text }]}>
                {job.title}
              </Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            {tags.map((tag, index) => (
              <View key={`${job.id}-tag-${index}`} style={[styles.metaChip, { backgroundColor: colors.primarySoft }]}>
                <Text style={[styles.metaText, { color: colors.primary }]}>{tag}</Text>
              </View>
            ))}
            {isSaved ? (
              <View style={[styles.metaChip, { backgroundColor: colors.surfaceAlt, borderColor: colors.border, borderWidth: 1 }]}>
                <Text style={[styles.metaText, { color: colors.primary }]}>Saved</Text>
              </View>
            ) : null}
            {isApplied ? (
              <View style={[styles.metaChip, { backgroundColor: colors.surfaceAlt, borderColor: colors.border, borderWidth: 1 }]}>
                <Text style={[styles.metaText, { color: colors.primary }]}>Applied</Text>
              </View>
            ) : null}
          </View>

          <Text numberOfLines={1} style={[styles.salary, { color: colors.text }]}>
            {job.salary || "Not specified"}
          </Text>
        </Pressable>

        <View style={styles.actionRow}>
          {source === "finder" ? (
            <Pressable
              style={({ pressed }) => [
                styles.ghostBtn,
                { borderColor: colors.border, backgroundColor: colors.surfaceAlt },
                isSaved && styles.ghostBtnDisabled,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => saveJob(job)}
              disabled={isSaved}
            >
              <Text style={[styles.ghostBtnText, { color: colors.primary }]}>
                {isSaved ? "Saved" : "Save Job"}
              </Text>
            </Pressable>
          ) : (
            <Pressable
              style={({ pressed }) => [
                styles.ghostBtn,
                { borderColor: colors.danger, backgroundColor: colors.surfaceAlt },
                pressed && styles.buttonPressed,
              ]}
              onPress={handleRemove}
            >
              <Text style={[styles.ghostBtnText, { color: colors.danger }]}>Remove Job</Text>
            </Pressable>
          )}

          <Pressable
            style={({ pressed }) => [
              styles.primaryBtn,
              { backgroundColor: colors.primary },
              isApplied && styles.primaryBtnDisabled,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleOpenDetails}
            disabled={isApplied}
          >
            <Text style={styles.primaryBtnText}>{isApplied ? "Applied" : "Apply"}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default JobCard;
