import { ThemedView } from "@/components/themed-view";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef, useState } from "react";
import {
  Button,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View
} from "react-native";
import { WebView } from "react-native-webview";

const WEBSITE_URL = "https://starone-nao-dev-app.cloud.tyfone.com";
function Header({ onClose }: { onClose?: () => void }) {
  return (
    <LinearGradient
      colors={["#8B5CF6", "#A855F7", "#7C3AED"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.header}
    >
      <Text style={styles.headerTitle}>Open Additional Account</Text>
      <Pressable onPress={onClose} style={styles.closeButton}>
        <Text style={styles.closeIcon}>✕</Text>
      </Pressable>
    </LinearGradient>
  );
}

// Test component to replicate the address input action sheet scenario
function TestActionSheetInput() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<TextInput>(null);

  const handleBlurInput = () => {
    if (inputRef.current) {
      inputRef.current.blur();
    }
  };

  const dismissKeyboard = () => {
    handleBlurInput();
    Keyboard.dismiss();
  };

  return (
    <>
      {/* Button to open the sheet */}
      <Pressable style={styles.openButton} onPress={() => setIsOpen(true)}>
        <Text style={styles.openButtonText}>Open Address Input Sheet</Text>
      </Pressable>

      {/* Modal simulating action sheet */}
      <Modal
        visible={isOpen}
        animationType="slide"
        transparent={true}
        onRequestClose={() => {
          dismissKeyboard();
          setIsOpen(false);
        }}
      >
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback onPress={() => {}}>
              <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.sheetContent}
              >
                {/* Drag indicator */}
                <View style={styles.dragIndicator} />

                {/* Close button */}
                <Pressable
                  style={styles.sheetCloseButton}
                  onPress={() => {
                    dismissKeyboard();
                    setIsOpen(false);
                  }}
                >
                  <Text style={styles.sheetCloseText}>Close</Text>
                </Pressable>

                {/* Input field - simulating address input */}
                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Address</Text>
                  <TextInput
                    ref={inputRef}
                    style={styles.textInput}
                    value={inputValue}
                    onChangeText={setInputValue}
                    placeholder="Enter your address"
                    placeholderTextColor="#999"
                  />
                </View>

                {/* InputAccessoryView with Done button */}
                {Platform.OS === "ios" && (
                    <SafeAreaView style={styles.accessoryContainer}>
                      <Button
                        onPress={() => {
                          handleBlurInput();
                          Keyboard.dismiss();
                        }}
                        title="Complete"
                      />
                    </SafeAreaView>
                )}

                {/* Spacer */}
                <View style={{ flex: 1 }} />
              </KeyboardAvoidingView>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
}

export default function HomeScreen() {
  const handleClose = () => {
    console.log("Close pressed");
  };

  // For web platform, use iframe
  if (Platform.OS === "web") {
    return (
      <ThemedView style={styles.container}>
        <Header onClose={handleClose} />
        <TestActionSheetInput />
        <iframe
          src={WEBSITE_URL}
          style={{ flex: 1, width: "100%", height: "100%", border: "none" }}
        />
      </ThemedView>
    );
  }

  // For iOS/Android, use WebView
  return (
    <ThemedView style={styles.container}>
       <Header onClose={handleClose} />
      {/* <TestActionSheetInput /> */}
      <WebView
        source={{ uri: WEBSITE_URL }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        hideKeyboardAccessoryView={true}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "500",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
  closeButton: {
    padding: 8,
  },
  closeIcon: {
    fontSize: 20,
    color: "#FFFFFF",
    fontWeight: "300",
  },
  webview: {
    flex: 1
  },
  // Test component styles
  openButton: {
    backgroundColor: "#7C3AED",
    padding: 16,
    margin: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  openButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  sheetContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    minHeight: "60%",
  },
  dragIndicator: {
    width: 40,
    height: 4,
    backgroundColor: "#CCCCCC",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 20,
  },
  sheetCloseButton: {
    alignSelf: "flex-end",
    padding: 8,
  },
  sheetCloseText: {
    color: "#7C3AED",
    fontSize: 16,
    fontWeight: "600",
  },
  inputContainer: {
    marginTop: 20,
  },
  inputLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    backgroundColor: "#F5F5F5",
  },
  doneButton: {
    backgroundColor: "#10B981",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  doneButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  accessoryContainer: {
    backgroundColor: "#F0F0F0",
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
});
