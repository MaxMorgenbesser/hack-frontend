import { getPrompt, IPrompt, putPrompt } from "@/api/prompt";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";




const Prompt = () => {
    const [prompt, setPrompt] = useState<IPrompt>();
    const [coupons, setCoupons] = useState(false);
    const [feedback, setFeedback] = useState(false);
    const [newsletters, setNewsletters] = useState(false);
    const [exclusions, setExclusions] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchPrompt = async () => {
        try {
            const promptData = await getPrompt();
            console.log(promptData);
            setPrompt(promptData);
            setCoupons(promptData.coupons);
            setFeedback(promptData.Feedback);
            setNewsletters(promptData.Newsletters);
            setExclusions(promptData.exclusions);
        }
        catch (e) {
            console.error(e);
            Alert.alert("Error", "Failed to load prompt settings");
        }
    }

    const savePrompt = async () => {
        setLoading(true);
        try {
           const response = await putPrompt(coupons, feedback, newsletters, exclusions);
           const data = await response.json();
         
        //    Alert.alert("Success", "Prompt settings saved successfully");
        }
        catch (e) {
            console.error(e);
            Alert.alert("Error", "Failed to save prompt settings");
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchPrompt();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Prompt Settings</Text>
                <Text style={styles.subtitle}>Configure your spam detection preferences</Text>

                <View style={styles.section}>
                    
                    
                    <View style={styles.switchContainer}>
                        <View style={styles.switchItem}>
                            <View style={styles.switchRow}>
                                <Text style={styles.switchLabel}>Coupons</Text>
                                <Switch
                                    value={coupons}
                                    onValueChange={setCoupons}
                                    trackColor={{ false: "#E5E5EA", true: "#007AFF" }}
                                    thumbColor={coupons ? "#FFFFFF" : "#FFFFFF"}
                                />
                            </View>
                            <Text style={styles.switchDescription}>
                                {coupons ? "Coupons will be sent to spam" : "Coupons will not be sent to spam"}
                            </Text>
                        </View>
                        
                        <View style={styles.switchItem}>
                            <View style={styles.switchRow}>
                                <Text style={styles.switchLabel}>Feedback</Text>
                                <Switch
                                    value={feedback}
                                    onValueChange={setFeedback}
                                    trackColor={{ false: "#E5E5EA", true: "#007AFF" }}
                                    thumbColor={feedback ? "#FFFFFF" : "#FFFFFF"}
                                />
                            </View>
                            <Text style={styles.switchDescription}>
                                {feedback ? "Feedback requests will be sent to spam" : "Feedback requests will not be sent to spam"}
                            </Text>
                        </View>
                        
                        <View style={styles.switchItem}>
                            <View style={styles.switchRow}>
                                <Text style={styles.switchLabel}>Newsletters</Text>
                                <Switch
                                    value={newsletters}
                                    onValueChange={setNewsletters}
                                    trackColor={{ false: "#E5E5EA", true: "#007AFF" }}
                                    thumbColor={newsletters ? "#FFFFFF" : "#FFFFFF"}
                                />
                            </View>
                            <Text style={styles.switchDescription}>
                                {newsletters ? "Newsletters will be sent to spam" : "Newsletters will not be sent to spam"}
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Exclusions</Text>
                    <Text style={styles.inputLabel}>
                        Enter a comma-separated list of terms to exclude from spam detection
                    </Text>
                    <TextInput
                        style={styles.textInput}
                        value={exclusions}
                        onChangeText={setExclusions}
                        placeholder="e.g., important, urgent, meeting"
                        placeholderTextColor="#8E8E93"
                        multiline
                        numberOfLines={3}
                    />
                </View>

                <TouchableOpacity 
                    style={[styles.saveButton, loading && styles.saveButtonDisabled]}
                    onPress={savePrompt}
                    disabled={loading}
                >
                    <Text style={styles.saveButtonText}>
                        {loading ? "Saving..." : "Save Settings"}
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        color: "#333",
        marginBottom: 4,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 16,
        color: "#666",
        textAlign: "center",
        marginBottom: 12,
    },
    section: {
        backgroundColor: "white",
        borderRadius: 12,
        padding: 20,
        marginBottom: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#333",
        marginBottom: 16,
    },
    switchContainer: {
        gap: 20,
    },
    switchItem: {
        gap: 8,
    },
    switchRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 4,
    },
    switchLabel: {
        fontSize: 16,
        color: "#333",
        fontWeight: "500",
    },
    switchDescription: {
        fontSize: 14,
        color: "#666",
        fontStyle: "italic",
        marginLeft: 4,
    },
    inputLabel: {
        fontSize: 14,
        color: "#666",
        marginBottom: 6,
        lineHeight: 20,
    },
    textInput: {
        borderWidth: 1,
        borderColor: "#E5E5EA",
        borderRadius: 8,
        padding: 16,
        fontSize: 16,
        color: "#333",
        backgroundColor: "#F8F8F8",
        textAlignVertical: "top",
        minHeight: 80,
    },
    saveButton: {
        backgroundColor: "#007AFF",
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 20,
        shadowColor: "#007AFF",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    saveButtonDisabled: {
        backgroundColor: "#8E8E93",
        shadowOpacity: 0,
        elevation: 0,
    },
    saveButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
    },
});

export default Prompt;