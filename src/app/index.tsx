import React, { useState, useCallback } from "react";
import { StyleSheet, Text, View, Pressable, FlatList } from "react-native";
import { Video, ResizeMode } from "expo-av";
import { router, useFocusEffect } from "expo-router";
import api from "../utils/crud-api";

export default function Index() {
  const [phones, setPhones] = useState<any[]>([]);

  const fetchPhones = () => {
    api
      .get("phones")
      .then((res) => setPhones(res.data))
      .catch((err) => console.log("Error fetching phones:", err));
  };

  useFocusEffect(
    useCallback(() => {
      fetchPhones();
    }, [])
  );

  const handleDelete = (id: any) => {
    api
      .delete(`phones/${id}`)
      .then(() => fetchPhones())
      .catch((err) => console.log("Error deleting phone:", err));
  };

  return (
    <View style={styles.container}>
      <Video
        source={require("../../assets/back 1.mp4")}
        style={styles.backgroundVideo}
        resizeMode={ResizeMode.COVER}
        shouldPlay
        isLooping
        isMuted
      />

      <View style={styles.overlay}>
        <Text style={styles.title}>Student Directory</Text>

        <Pressable
          style={styles.addBtn}
          onPress={() => router.push("/addPhone" as any)}
        >
          <Text style={styles.btnText}>Add Phone</Text>
        </Pressable>

        <FlatList
          data={phones}
          keyExtractor={(item, index) =>
            item.id ? item.id.toString() : index.toString()
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.infoContainer}>
                <Text style={styles.nameText}>{item.name}</Text>
                <Text style={styles.subText}>Section: {item.sect}</Text>
                <Text style={styles.subText}>{item.tel}</Text>
              </View>

              <View style={styles.actionContainer}>
                <Pressable
                  style={styles.editBtn}
                  onPress={() =>
                    router.push({
                      pathname: "/updatePhone" as any,
                      params: {
                        id: String(item.id ?? ""),
                        name: String(item.name ?? ""),
                        sect: String(item.sect ?? ""),
                        tel: String(item.tel ?? ""),
                      },
                    })
                  }
                >
                  <Text style={styles.editBtnText}>Edit</Text>
                </Pressable>

                <Pressable
                  style={styles.deleteBtn}
                  onPress={() => handleDelete(item.id)}
                >
                  <Text style={styles.deleteBtnText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  backgroundVideo: {
    position: "absolute",
    top: -180,
    left: 0,
    right: 0,
    width: "100%",
    height: "150%",
  },
  overlay: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: "rgba(0, 0, 0, 0.2)",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 15,
    textShadowColor: "rgba(0, 0, 0, 0.9)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  addBtn: {
    backgroundColor: "rgba(13, 148, 136, 0.9)",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
  card: {
    backgroundColor: "rgba(15, 32, 53, 0.8)",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  infoContainer: { flex: 1, paddingRight: 10 },
  nameText: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  subText: {
    color: "#f1f5f9",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 2,
  },
  actionContainer: { flexDirection: "row", gap: 8 },
  editBtn: {
    backgroundColor: "#facc15",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  editBtnText: { color: "#000", fontWeight: "bold", fontSize: 15 },
  deleteBtn: {
    backgroundColor: "#e11d48",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  deleteBtnText: { color: "#fff", fontWeight: "bold", fontSize: 15 },
});