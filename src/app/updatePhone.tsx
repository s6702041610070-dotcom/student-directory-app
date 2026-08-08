import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { RadioButton } from 'react-native-paper';
import api from '../utils/crud-api';

const UpdatePhone = () => {
  const params = useLocalSearchParams<{
    id: string;
    name: string;
    sect: string;
    tel: string;
  }>();

  const [newName, setNewName] = useState(params.name || '');
  const [newSect, setNewSect] = useState(params.sect || 'CED');
  const [newTel, setNewTel] = useState(params.tel || '');
  const router = useRouter();

  useEffect(() => {
    if (params.id && (!params.name || !params.tel)) {
      api.get(`phones/${params.id}`)
        .then((res) => {
          if (res.data) {
            setNewName(res.data.name || '');
            setNewSect(res.data.sect || 'CED');
            setNewTel(res.data.tel || '');
          }
        })
        .catch((err) => console.log('Error fetching phone:', err));
    }
  }, [params.id]);

  const updatePhone = async () => {
    if (!newName || !newSect || !newTel) {
      Alert.alert('แจ้งเตือน', 'กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }

    try {
      await api.put(`phones/${params.id}`, {
        name: newName,
        sect: newSect,
        tel: newTel,
      });
      router.replace('/');
    } catch (err) {
      console.log(err);
      Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถอัปเดตข้อมูลได้');
    }
  };

  return (
    <View style={styles.container}>
      {/* วิดีโอพื้นหลัง */}
      <Video
        source={require('../../assets/back3.mp4')}
        style={styles.backgroundVideo}
        resizeMode={ResizeMode.COVER}
        shouldPlay
        isLooping
        isMuted
      />

      <View style={styles.overlay}>
        {/* การ์ดกระจกโปร่งแสงโทนอุ่น */}
        <View style={styles.glassCard}>
          <Text style={styles.title}>Update Student Info</Text>

          {/* ช่องกรอก Name */}
          <Text style={styles.label}>Name:</Text>
          <TextInput
            style={styles.input}
            value={newName}
            onChangeText={setNewName}
            placeholder="Name"
            placeholderTextColor="#94a3b8"
          />

          {/* ตัวเลือก Section */}
          <Text style={styles.label}>Section:</Text>
          <RadioButton.Group
            value={newSect}
            onValueChange={(value) => setNewSect(value)}
          >
            <View style={styles.radioRow}>
              <View style={styles.radioItem}>
                <RadioButton value="CED" color="#0284c7" uncheckedColor="#475569" />
                <Text style={styles.radioText}>CED</Text>
              </View>
              <View style={styles.radioItem}>
                <RadioButton value="TCT" color="#0284c7" uncheckedColor="#475569" />
                <Text style={styles.radioText}>TCT</Text>
              </View>
            </View>
          </RadioButton.Group>

          {/* ช่องกรอก Tel */}
          <Text style={styles.label}>Tel:</Text>
          <TextInput
            style={styles.input}
            value={newTel}
            onChangeText={setNewTel}
            placeholder="Phone No."
            placeholderTextColor="#94a3b8"
            keyboardType="phone-pad"
          />

          {/* ปุ่มกด Cancel & Update */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={[styles.btn, styles.cancelBtn]}
            >
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={updatePhone}
              style={[styles.btn, styles.updateBtn]}
            >
              <Text style={styles.btnText}>Update Info</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default UpdatePhone;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundVideo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '140%',
  },
  overlay: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  // กล่องฟอร์มแบบกระจกฝ้าโปร่งแสงโทนอุ่น
  glassCard: {
    backgroundColor: 'rgba(255, 248, 240, 0.45)', // พื้นหลังสีครีมใสกลมกลืนกับท้องฟ้า
    borderRadius: 20,
    padding: 20,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.6)', // ขอบกระจกสีขาวใส
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a', // สีน้ำเงินกรมท่าเข้ม คมชัด
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b', // สีสเลทเข้ม คมชัด อ่านง่าย
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.85)', // กล่องอินพุตสีขาวนวลโปร่งแสงเล็กน้อย
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    color: '#0f172a',
    fontWeight: '500',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  radioText: {
    color: '#1e293b',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
    gap: 12,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: '#d97706', // สีส้มอำพัน (เข้ากับแสงอาทิตย์ยามเย็น)
  },
  updateBtn: {
    backgroundColor: '#0284c7', // สีฟ้าทะเลลึก ตัดกับปุ่มส้มอย่างลงตัว
  },
  btnText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});