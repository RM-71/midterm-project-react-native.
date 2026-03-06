import React, { useEffect, useMemo, useRef, useState, useContext } from "react";
import {
  Alert,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  ApplicationFormErrors,
  ApplicationFormValues,
  validateApplicationForm,
} from "../utils/validations";
import { useTheme } from "../context/ThemeContext";
import { JobContext } from "../context/JobContext";
import { createApplicationFormStyles } from "./ApplicationFormScreen.styles";
import { RootStackParamList } from "../navigation/types";
import {
  buildJobSections,
  extractSkills,
  getSeniority,
  getWorkModel,
} from "../utils/jobDetails";

const defaultValues: ApplicationFormValues = {
  name: "",
  email: "",
  contact: "",
  reason: "",
};
type ApplicationFormScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "ApplicationForm"
>;

const ApplicationFormScreen = ({ route, navigation }: ApplicationFormScreenProps) => {
  const { job, source } = route.params;
  const { colors, mode } = useTheme();
  const { appliedJobIds, markAsApplied } = useContext(JobContext);
  const scrollRef = useRef<ScrollView>(null);
  const [values, setValues] = useState<ApplicationFormValues>(defaultValues);
  const [errors, setErrors] = useState<ApplicationFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const styles = useMemo(() => createApplicationFormStyles(colors), [colors]);
  const sections = useMemo(() => buildJobSections(job.description || ""), [job.description]);
  const workModel = useMemo(
    () => (job.workModel?.trim() ? job.workModel : getWorkModel(`${job.title} ${sections.raw}`)),
    [job.workModel, job.title, sections.raw]
  );
  const seniorityLevel = useMemo(
    () =>
      job.seniorityLevel?.trim()
        ? job.seniorityLevel
        : getSeniority(job.title, sections.raw),
    [job.seniorityLevel, job.title, sections.raw]
  );
  const skills = useMemo(() => extractSkills(job.tags), [job.tags]);

  const scrollToSubmitArea = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollToEnd({ animated: true });
  };

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () => {
      scrollToSubmitArea();
    });
    return () => {
      showSub.remove();
    };
  }, []);

  const setField = (field: keyof ApplicationFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleInputFocus = () => {
    scrollToSubmitArea();
    setTimeout(() => scrollToSubmitArea(), 180);
  };

  const handleSubmit = () => {
    if (isSubmitting) return;
    if (appliedJobIds.includes(job.id)) {
      Alert.alert("Already Applied", "You have already submitted an application for this job.");
      return;
    }

    const validationErrors = validateApplicationForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    Alert.alert("Success", "Your application has been submitted!", [
      {
        text: "Okay",
        onPress: () => {
          markAsApplied(job.id);
          setValues(defaultValues);
          setErrors({});
          setIsSubmitting(false);
          if (navigation.canGoBack()) {
            navigation.goBack();
            return;
          }
          navigation.navigate(source === "saved" ? "SavedJobs" : "JobFinder");
        },
      },
    ]);
  };

  const locationLabel =
    Array.isArray(job.locations) && job.locations.length > 0
      ? typeof job.locations[0] === "string"
        ? job.locations[0]
        : job.locations[0]?.name || "Location"
      : "Location";

  const detailItems = [
    { label: "Job Type", value: job.jobType || "Not specified" },
    { label: "Location", value: locationLabel },
    { label: "Salary", value: job.salary || "Not specified" },
    { label: "Work Model", value: workModel },
    { label: "Seniority", value: seniorityLevel },
  ];

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.keyboardWrap}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={64}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          bounces={false}
          alwaysBounceVertical={false}
          overScrollMode="never"
        >
          <View style={styles.detailsCard}>
            <View style={[styles.logoWrap, { backgroundColor: colors.primarySoft }]}>
              {job.logo ? (
                <Image source={{ uri: job.logo }} style={styles.logoImage} />
              ) : (
                <Text style={[styles.logoFallbackText, { color: colors.primary }]}>
                  {(job.company || job.title || "J").charAt(0).toUpperCase()}
                </Text>
              )}
            </View>
            <Text style={styles.detailsTitle}>{job.title}</Text>
            {job.company ? (
              <Text style={styles.companyText}>{job.company}</Text>
            ) : null}

            <View style={styles.infoGrid}>
              {detailItems.map((item, index) => (
                <View
                  key={item.label}
                  style={[
                    styles.infoCard,
                    index === detailItems.length - 1 && styles.infoCardFull,
                    { backgroundColor: colors.surfaceAlt },
                  ]}
                >
                  <Text style={styles.infoLabel}>{item.label}</Text>
                  <Text numberOfLines={2} style={styles.infoValue}>
                    {item.value}
                  </Text>
                </View>
              ))}
            </View>

            <Text style={styles.sectionLabel}>Tags / Skills:</Text>
            <View style={styles.skillsRow}>
              {skills.map((skill, idx) => (
                <View key={`skill-${idx}`} style={styles.skillChip}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.sectionLabel}>Description:</Text>
            <Text style={styles.sectionBody}>{sections.description}</Text>

            <Text style={styles.sectionLabel}>Requirements:</Text>
            {sections.requirements.map((item, idx) => (
              <Text key={`req-${idx}`} style={styles.bulletItem}>
                {"\u2022"} {item}
              </Text>
            ))}

            <Text style={[styles.sectionLabel, styles.sectionGap]}>Benefits:</Text>
            {sections.benefits.map((item, idx) => (
              <Text key={`ben-${idx}`} style={styles.bulletItem}>
                {"\u2022"} {item}
              </Text>
            ))}
          </View>

          <View
            style={[
              styles.formCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                shadowColor: colors.shadow,
              },
            ]}
          >
            <Text style={styles.formHeading}>Application Form</Text>

            <View style={styles.fieldWrap}>
              <TextInput
                placeholder="Full Name"
                placeholderTextColor={colors.textMuted}
                style={[styles.input, errors.name && styles.inputError]}
                value={values.name}
                onChangeText={(text) => setField("name", text)}
                onFocus={handleInputFocus}
                returnKeyType="next"
                keyboardAppearance={mode === "dark" ? "dark" : "light"}
                selectionColor={colors.primary}
              />
              {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
            </View>

            <View style={styles.fieldWrap}>
              <TextInput
                placeholder="Email"
                placeholderTextColor={colors.textMuted}
                style={[styles.input, errors.email && styles.inputError]}
                value={values.email}
                onChangeText={(text) => setField("email", text)}
                onFocus={handleInputFocus}
                keyboardType="email-address"
                autoCapitalize="none"
                returnKeyType="next"
                keyboardAppearance={mode === "dark" ? "dark" : "light"}
                selectionColor={colors.primary}
              />
              {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
            </View>

            <View style={styles.fieldWrap}>
              <TextInput
                placeholder="Contact Number"
                placeholderTextColor={colors.textMuted}
                style={[styles.input, errors.contact && styles.inputError]}
                value={values.contact}
                onChangeText={(text) => setField("contact", text)}
                onFocus={handleInputFocus}
                keyboardType="phone-pad"
                returnKeyType="next"
                keyboardAppearance={mode === "dark" ? "dark" : "light"}
                selectionColor={colors.primary}
              />
              {errors.contact ? <Text style={styles.errorText}>{errors.contact}</Text> : null}
            </View>

            <View style={styles.fieldWrap}>
              <TextInput
                placeholder="Why should we hire you?"
                placeholderTextColor={colors.textMuted}
                style={[styles.input, styles.textArea, errors.reason && styles.inputError]}
                value={values.reason}
                onChangeText={(text) => setField("reason", text)}
                onFocus={handleInputFocus}
                multiline
                textAlignVertical="top"
                keyboardAppearance={mode === "dark" ? "dark" : "light"}
                selectionColor={colors.primary}
              />
              {errors.reason ? <Text style={styles.errorText}>{errors.reason}</Text> : null}
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.submitBtn,
                isSubmitting && styles.submitBtnDisabled,
                pressed && styles.submitBtnPressed,
              ]}
              onPress={handleSubmit}
              disabled={isSubmitting}
            >
              <Text style={styles.submitBtnText}>Submit Application</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ApplicationFormScreen;
