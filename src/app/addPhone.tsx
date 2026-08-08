import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  Image,
} from "react-native";
import { router } from "expo-router";
import api from "../utils/crud-api";

export default function AddPhone() {
  const [name, setName] = useState("");
  const [sect, setSect] = useState("CED");
  const [tel, setTel] = useState("");

  const handleAdd = async () => {
    if (!name || !tel) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    try {
      await api.post("phones", { name, sect, tel });
      // สั่งย้ายกลับหน้าแรกทันทีหลังบันทึกสำเร็จ
      router.replace("/" as any);
    } catch (err) {
      console.log("ERROR", err);
      alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล กรุณาตรวจสอบการเชื่อมต่อ API");
    }
  };

  return (
    <View style={styles.container}>
      {/* 1. รูปภาพพื้นหลัง pak1.jpg จากโฟลเดอร์ assets นอกสุด */}
      <Image
        source={require("../../assets/pak1.jpg")}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      {/* 2. ฟอร์มป้อนข้อมูล ลอยทับภาพพื้นหลัง */}
      <View style={styles.overlay}>
        <Text style={styles.title}>Add New Phone</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Name:</Text>
          <TextInput
            style={styles.input}
            placeholder="Your Name"
            placeholderTextColor="#888"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Section:</Text>
          <View style={styles.radioGroup}>
            <Pressable
              style={styles.radioOption}
              onPress={() => setSect("CED")}
            >
              <View
                style={[
                  styles.radioOuter,
                  sect === "CED" && styles.radioSelected,
                ]}
              >
                {sect === "CED" && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.radioText}>CED</Text>
            </Pressable>

            <Pressable
              style={styles.radioOption}
              onPress={() => setSect("TCT")}
            >
              <View
                style={[
                  styles.radioOuter,
                  sect === "TCT" && styles.radioSelected,
                ]}
              >
                {sect === "TCT" && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.radioText}>TCT</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Tel:</Text>
          <TextInput
            style={styles.input}
            placeholder="Phone No."
            placeholderTextColor="#888"
            value={tel}
            onChangeText={setTel}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.btnGroup}>
          <Pressable style={styles.cancelBtn} onPress={() => router.back()}>
            <Text style={styles.btnText}>Cancel</Text>
          </Pressable>

          <Pressable style={styles.addBtn} onPress={handleAdd}>
            <Text style={styles.btnText}>Add Phone</Text>
          </Pressable>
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
    backgroundColor: "transparent",
    paddingTop: 35,
    paddingHorizontal: 25,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#00FF66",
    textAlign: "center",
    marginBottom: 15,
    textShadowColor: "rgba(0, 0, 0, 0.9)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  inputGroup: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  label: {
    width: 75,
    fontSize: 15,
    fontWeight: "bold",
    color: "#FFFFFF",
    textShadowColor: "rgba(0, 0, 0, 0.9)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  input: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    fontSize: 14,
    color: "#000",
  },
  radioGroup: {
    flexDirection: "row",
    gap: 20,
  },
  radioOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  radioSelected: {
    borderColor: "#00FF66",
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#00FF66",
  },
  radioText: {
    fontSize: 14,
    color: "#FFFFFF",
    fontWeight: "bold",
    textShadowColor: "rgba(0, 0, 0, 0.9)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  btnGroup: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 15,
    marginTop: 12,
  },
  cancelBtn: {
    backgroundColor: "#d97706",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  addBtn: {
    backgroundColor: "#4b5563",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});