import { getHistory, HistoryItem } from "@/api/history";
import DateTimePicker from '@react-native-community/datetimepicker';
import { useEffect, useState } from "react";
import { FlatList, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const History = () => {

    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [showSpam, setShowSpam] = useState(true);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [showDateModal, setShowDateModal] = useState(false);

    const fetchHistory = async ( ) => {
        try {
            const history = await getHistory();
            setHistory(history.data);
        }
        catch (e) {
            console.error(e)
        }

    }

    useEffect(() => {
        fetchHistory();
    }, []);

    // Filter history based on showSpam state and selected date
    const filteredHistory = history.filter(item => {
        // Filter by spam status
        if (item.is_spam !== showSpam) return false;
        
        // Filter by date if a date is selected
        if (selectedDate) {
            const itemDate = new Date(item.created_at);
            const itemDateOnly = new Date(itemDate.getFullYear(), itemDate.getMonth(), itemDate.getDate());
            const selectedDateOnly = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
            return itemDateOnly.getTime() === selectedDateOnly.getTime();
        }
        
        return true;
    });

    // Format date for display
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    };

    // Format date for display in UI
    const formatDateForDisplay = (date: Date) => {
        return date.toLocaleDateString();
    };

    // Handle date picker changes
    const handleDateChange = (event: any, selectedDate?: Date) => {
        if (selectedDate) {
            setSelectedDate(selectedDate);
        }
    };

    // Clear date filter
    const clearDateFilter = () => {
        setSelectedDate(null);
    };

    // Get current date filter display text
    const getDateFilterText = () => {
        if (selectedDate) {
            return formatDateForDisplay(selectedDate);
        }
        return 'All Dates';
    };

    // Render individual history item
    const renderHistoryItem = ({ item }: { item: HistoryItem }) => (
        <View style={styles.historyItem}>
            <View style={styles.historyHeader}>
               
                <View style={[styles.statusBadge, item.is_spam ? styles.spamBadge : styles.notSpamBadge]}>
                    <Text style={[styles.statusText, item.is_spam ? styles.spamText : styles.notSpamText]}>
                        {item.is_spam ? "Spam" : "Not Spam"}
                    </Text>
                </View>
            </View>
            
            {/* Display the image */}
            <View style={styles.imageContainer}>
                <Image 
                    source={{ uri: item.file }} 
                    style={styles.historyImage}
                    resizeMode="cover"
                />
            </View>
            
            <Text style={styles.timestamp}>
                {formatDate(item.created_at)}
            </Text>
            <Text style={styles.userId}>
                User ID: {item.user_id}
            </Text>
        </View>
    );

    return (
        <SafeAreaView style={{flex: 1}}>
    
    
            <View style={styles.container}>
                {/* Date Filter Button */}
                <TouchableOpacity 
                    style={styles.dateFilterButton}
                    onPress={() => setShowDateModal(true)}
                >
                    <Text style={styles.dateFilterButtonText}>
                        📅 {getDateFilterText()}
                    </Text>
                    <Text style={styles.dateFilterButtonIcon}>▼</Text>
                </TouchableOpacity>

                <View style={styles.header}>
                    <TouchableOpacity 
                        style={[styles.tabButton, showSpam && styles.selectedTab]}
                        onPress={() => setShowSpam(true)}
                    >
                        <Text style={[styles.tabText, showSpam && styles.selectedTabText]}>Show Spam</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.tabButton, !showSpam && styles.selectedTab]}
                        onPress={() => setShowSpam(false)}
                    >
                        <Text style={[styles.tabText, !showSpam && styles.selectedTabText]}>Show Not Spam</Text>
                    </TouchableOpacity>
                </View>
                
                <FlatList
                    data={filteredHistory}
                    renderItem={renderHistoryItem}
                    keyExtractor={(item) => item.id.toString()}
                    style={styles.flatList}
                    contentContainerStyle={styles.flatListContent}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>
                                No {showSpam ? 'spam' : 'non-spam'} items found
                            </Text>
                        </View>
                    }
                />
            </View>

            {/* Date Filter Modal */}
            <Modal
                visible={showDateModal}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowDateModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Select Date</Text>
                            <TouchableOpacity 
                                style={styles.modalCloseButton}
                                onPress={() => setShowDateModal(false)}
                            >
                                <Text style={styles.modalCloseText}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.modalBody}>
                            <Text style={styles.modalDescription}>
                                Choose a date to filter the history items
                            </Text>
                            
                            <View style={styles.datePickerContainer}>
                                <DateTimePicker
                                    value={selectedDate || new Date()}
                                    mode="date"
                                    display="default"
                                    onChange={handleDateChange}
                                    style={styles.datePicker}
                                />
                            </View>

                            <View style={styles.modalButtons}>
                                <TouchableOpacity 
                                    style={styles.modalClearButton}
                                    onPress={clearDateFilter}
                                >
                                    <Text style={styles.modalClearButtonText}>Clear Filter</Text>
                                </TouchableOpacity>
                                
                                <TouchableOpacity 
                                    style={styles.modalApplyButton}
                                    onPress={() => setShowDateModal(false)}
                                >
                                    <Text style={styles.modalApplyButtonText}>Done</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>


        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#f5f5f5",
    },
    header: {
        flexDirection: "row",
        backgroundColor: "#eee",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
        borderRadius: 8,
        padding: 4,
    },
    tabButton: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 6,
        alignItems: "center",
    },
    selectedTab: {
        backgroundColor: "#007AFF",
    },
    tabText: {
        fontSize: 16,
        color: "#666",
        fontWeight: "500",
    },
    selectedTabText: {
        color: "white",
        fontWeight: "600",
    },
    flatList: {
        flex: 1,
    },
    flatListContent: {
        paddingBottom: 20,
    },
    historyItem: {
        backgroundColor: "white",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    imageContainer: {
        marginVertical: 12,
        borderRadius: 8,
        overflow: "hidden",
        backgroundColor: "#f0f0f0",
    },
    historyImage: {
        width: "100%",
        height: 200,
        borderRadius: 8,
    },
    historyHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
    },
    fileName: {
        fontSize: 16,
        fontWeight: "600",
        color: "#333",
        flex: 1,
        marginRight: 12,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        minWidth: 70,
        alignItems: "center",
    },
    spamBadge: {
        backgroundColor: "#ffebee",
    },
    notSpamBadge: {
        backgroundColor: "#e8f5e8",
    },
    statusText: {
        fontSize: 12,
        fontWeight: "600",
    },
    spamText: {
        color: "#d32f2f",
    },
    notSpamText: {
        color: "#2e7d32",
    },
    timestamp: {
        fontSize: 14,
        color: "#666",
        marginBottom: 4,
    },
    userId: {
        fontSize: 12,
        color: "#999",
    },
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 40,
    },
    emptyText: {
        fontSize: 16,
        color: "#666",
        textAlign: "center",
    },
    dateFilterButton: {
        backgroundColor: "white",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    dateFilterButtonText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#333",
    },
    dateFilterButtonIcon: {
        fontSize: 12,
        color: "#666",
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        backgroundColor: "white",
        borderRadius: 16,
        width: "90%",
        maxHeight: "80%",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: "#e0e0e0",
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#333",
    },
    modalCloseButton: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: "#f0f0f0",
        justifyContent: "center",
        alignItems: "center",
    },
    modalCloseText: {
        fontSize: 16,
        color: "#666",
        fontWeight: "600",
    },
    modalBody: {
        padding: 20,
    },
    modalDescription: {
        fontSize: 16,
        color: "#666",
        textAlign: "center",
        marginBottom: 20,
    },
    datePickerContainer: {
        alignItems: "center",
        marginBottom: 30,
    },
    datePicker: {
        width: 200,
        height: 200,
    },
    modalButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 12,
    },
    modalClearButton: {
        flex: 1,
        backgroundColor: "#f0f0f0",
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: "center",
    },
    modalClearButtonText: {
        color: "#666",
        fontSize: 16,
        fontWeight: "600",
    },
    modalApplyButton: {
        flex: 1,
        backgroundColor: "#007AFF",
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: "center",
    },
    modalApplyButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
    }
})


export default History;