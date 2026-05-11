"use client"

import { useState, useRef, useCallback } from "react"
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ActivityIndicator, Alert, Platform } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Camera, useCameraDevice, useCameraPermission } from "react-native-vision-camera"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import ImagePicker from "react-native-image-crop-picker"
import { useTheme } from "../context/ThemeContext"
import { BackIcon, FlashIcon, FlashOffIcon, ImageIcon } from "../components/icons"
import type { RootStackNavigationProp } from "../types/navigation"

const CameraScreen = () => {
  const { hasPermission, requestPermission } = useCameraPermission()
  const navigation = useNavigation<RootStackNavigationProp>()
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()
  const [isTakingPicture, setIsTakingPicture] = useState(false)
  const [isSelectingFromGallery, setIsSelectingFromGallery] = useState(false)
  const [flash, setFlash] = useState<"off" | "auto" | "on" | undefined>("off")
  const camera = useRef<Camera>(null)
  const device = useCameraDevice("back")

  const toggleFlash = useCallback(() => {
    setFlash((f) => (f === "off" ? "on" : "off"))
  }, [])

  const takePicture = async () => {
    if (camera.current && !isTakingPicture) {
      setIsTakingPicture(true)
      try {
        const photo = await camera.current.takePhoto({
          flash: flash,
        })

        navigation.navigate("Result", {
          photoPath: photo.path,
          photoWidth: photo.width,
          photoHeight: photo.height,
        } as any)
      } catch (error) {
        console.error("Error taking picture:", error)
        Alert.alert("Hata", "Fotoğraf çekilirken bir hata oluştu.")
      } finally {
        setIsTakingPicture(false)
      }
    }
  }

  const selectFromGallery = async () => {
    if (isSelectingFromGallery) return

    setIsSelectingFromGallery(true)
    try {
      const image = await ImagePicker.openPicker({
        width: 1000,
        height: 1000,
        cropping: true,
        cropperToolbarTitle: "Görüntüyü Düzenle",
        cropperChooseText: "Seç",
        cropperCancelText: "İptal",
        includeBase64: false,
        compressImageQuality: 0.8,
        mediaType: "photo",
        cropperStatusBarColor: colors.primary,
        cropperToolbarColor: colors.primary,
        cropperToolbarWidgetColor: "#FFFFFF",
        freeStyleCropEnabled: true,
        showCropGuidelines: true,
      })

      navigation.navigate("Result", {
        photoPath: Platform.OS === "ios" ? image.sourceURL || image.path : image.path,
        photoWidth: image.width,
        photoHeight: image.height,
      } as any)
    } catch (error: any) {
      if (error.code !== "E_PICKER_CANCELLED") {
        Alert.alert("Hata", "Görüntü seçilirken bir hata oluştu: " + error.message)
        console.error("Görüntü seçme hatası:", error)
      }
    } finally {
      setIsSelectingFromGallery(false)
    }
  }

  const renderPermissionRequest = () => {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background, justifyContent: "center", alignItems: "center" },
        ]}
      >
        <View style={[styles.permissionContainer, { backgroundColor: colors.card }]}>
          <Text style={[styles.permissionText, { color: colors.text }]}>
            Görüntü çevirisi için kamera izni gerekiyor
          </Text>
          <TouchableOpacity
            style={[styles.permissionButton, { backgroundColor: colors.secondary }]}
            onPress={requestPermission}
          >
            <Text style={[styles.permissionButtonText]}>İZİN VER</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  if (!device) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background, justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    )
  }

  if (!hasPermission) {
    return renderPermissionRequest()
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <Camera ref={camera} style={styles.camera} device={device} isActive={true} photo={true} enableZoomGesture />

      <View style={[styles.topControls, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <BackIcon stroke="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.flashButton} onPress={toggleFlash}>
          {flash === "on" ? <FlashIcon stroke="#FFFFFF" /> : <FlashOffIcon stroke="#FFFFFF" />}
        </TouchableOpacity>
      </View>

      <View style={[styles.bottomControls, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity style={styles.galleryButton} onPress={selectFromGallery} disabled={isSelectingFromGallery}>
          <ImageIcon stroke="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.captureButtonContainer}>
          <TouchableOpacity
            style={[styles.captureButton, isTakingPicture && styles.captureButtonDisabled]}
            onPress={takePicture}
            disabled={isTakingPicture}
          >
            {isTakingPicture ? (
              <ActivityIndicator color="#000000" size="large" />
            ) : (
              <View style={styles.captureButtonInner} />
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.placeholderRight} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  camera: {
    flex: 1,
  },
  topControls: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  flashButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  bottomControls: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  galleryButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderRight: {
    width: 44,
  },
  captureButtonContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  captureButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  captureButtonDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.5)",
  },
  captureButtonInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: "#000000",
  },
  permissionContainer: {
    width: "80%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  permissionText: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 22,
  },
  permissionButton: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  permissionButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 1,
  },
})

export default CameraScreen
