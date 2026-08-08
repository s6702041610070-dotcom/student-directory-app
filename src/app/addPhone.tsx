import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import { router } from "expo-router";
import { RadioButton } from "react-native-paper";
import api from "../utils/crud-api";

export default function AddPhone() {
  const [name, setName] = useState("");
  const [sect, setSect] = useState("CED");
  const [tel, setTel] = useState("");

  const handleAdd = async () => {
    if (!name || !tel) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    try {
      await api.post("phones", { name, sect, tel });
      router.replace("/" as any);
    } catch (err) {
      console.log("ERROR", err);
      Alert.alert("เกิดข้อผิดพลาด", "ไม่สามารถบันทึกข้อมูลได้");
    }
  };

  return (
    <View style={styles.container}>
      {/* 1. รูปภาพพื้นหลัง pak1.jpg */}
      <Image
        source={require("../../assets/pak1.jpg")}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      {/* 2. ฟอร์มแบบไม่มีกล่องการ์ดพื้นหลัง */}
      <View style={styles.overlay}>
        <Text style={styles.title}>Add New Student</Text>

        {/* ช่องกรอก Name */}
        <Text style={styles.label}>Name:</Text>
        <TextInput
          style={styles.input}
          placeholder="Your Name"
          placeholderTextColor="#94a3b8"
          value={name}
          onChangeText={setName}
        />

        {/* ตัวเลือก Section */}
        <Text style={styles.label}>Section:</Text>
        <RadioButton.Group
          value={sect}
          onValueChange={(value) => setSect(value)}
        >
          <View style={styles.radioRow}>
            <View style={styles.radioItem}>
              <RadioButton value="CED" color="#0284c7" uncheckedColor="#ffffff" />
              <Text style={styles.radioText}>CED</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton value="TCT" color="#0284c7" uncheckedColor="#ffffff" />
              <Text style={styles.radioText}>TCT</Text>
            </View>
          </View>
        </RadioButton.Group>

        {/* ช่องกรอก Tel */}
        <Text style={styles.label}>Tel:</Text>
        <TextInput
          style={styles.input}
          placeholder="Phone No."
          placeholderTextColor="#94a3b8"
          value={tel}
          onChangeText={setTel}
          keyboardType="phone-pad"
        />

        {/* ปุ่ม Cancel และ Add Student */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.btn, styles.cancelBtn]}
            onPress={() => router.back()}
          >
            <Text style={styles.btnText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.addBtn]}
            onPress={handleAdd}
          >
            <Text style={styles.btnText}>Add Student</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  backgroundImage: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 20,
    letterSpacing: 0.5,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 6,
    marginTop: 10,
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  input: {
    height: 48,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    color: "#0f172a",
    fontWeight: "500",
  },
  radioRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 2,
  },
  radioItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 24,
  },
  radioText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 28,
    gap: 12,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  cancelBtn: {
    backgroundColor: "#d97706",
  },
  addBtn: {
    backgroundColor: "#0284c7",
  },
  btnText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
});