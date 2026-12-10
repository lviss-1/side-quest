import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { Screen } from '../enums';
import { formatCoordinates } from '../quests';
import { colors, fonts, sharedStyles } from '../theme';

Geolocation.setRNConfiguration({
  skipPermissionRequests: false,
  authorizationLevel: 'whenInUse',
});

const PHOTO_OPTIONS = {
  mediaType: 'photo',
  quality: 0.3,
  maxWidth: 400,
  maxHeight: 400,
  includeBase64: true,
};

const LOCATION_OPTIONS = {
  enableHighAccuracy: true,
  timeout: 15000,
  maximumAge: 10000,
};

const getPhotoErrorText = errorCode =>
  errorCode === 'permission'
    ? 'Camera or photo access is off. Turn it on in Settings, then try again.'
    : "Couldn't get a photo. Try again.";

export default function ProofScreen({ quest, onComplete, changeScreen }) {
  const [photoUri, setPhotoUri] = useState(null);
  const [location, setLocation] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationFailed, setLocationFailed] = useState(false);
  const [photoError, setPhotoError] = useState(null);

  const stampLocation = () => {
    setLocation(null);
    setLocationFailed(false);
    setIsLocating(true);
    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, lng: longitude });
        setIsLocating(false);
      },
      () => {
        setLocationFailed(true);
        setIsLocating(false);
      },
      LOCATION_OPTIONS,
    );
  };

  const takePhoto = async () => {
    setPhotoError(null);
    try {
      let result = await launchCamera(PHOTO_OPTIONS);
      if (result.errorCode === 'camera_unavailable') {
        result = await launchImageLibrary(PHOTO_OPTIONS);
      }
      if (result.didCancel) {
        return;
      }
      if (result.errorCode) {
        setPhotoError(getPhotoErrorText(result.errorCode));
        return;
      }

      const asset = result.assets?.[0];
      if (!asset?.base64) {
        setPhotoError(getPhotoErrorText());
        return;
      }
      setPhotoUri(`data:${asset.type};base64,${asset.base64}`);
      stampLocation();
    } catch {
      setPhotoError(getPhotoErrorText());
    }
  };

  const getLocationText = () => {
    if (location) {
      return formatCoordinates(location.lat, location.lng);
    }
    if (isLocating) {
      return 'Finding your location…';
    }
    if (locationFailed) {
      return 'Location unavailable. You can still complete the quest.';
    }
    return 'Added when you take a photo.';
  };

  const canComplete = photoUri !== null && !isLocating;

  return (
    <View style={styles.container}>
      <Pressable
        style={sharedStyles.backLink}
        onPress={() => changeScreen(Screen.DETAIL)}
      >
        <Text style={sharedStyles.textButtonText}>‹ Quest</Text>
      </Pressable>
      <Text style={[sharedStyles.screenTitle, styles.title]}>Prove it</Text>

      <View style={[styles.photoBox, sharedStyles.cornersC]}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.photo} />
        ) : (
          <Text style={styles.placeholder}>Your photo shows up here</Text>
        )}
      </View>
      <Pressable style={sharedStyles.textButton} onPress={takePhoto}>
        <Text style={sharedStyles.textButtonText}>
          {photoUri ? 'Retake photo' : 'Take photo'}
        </Text>
      </Pressable>
      {photoError && <Text style={styles.error}>{photoError}</Text>}

      <View style={[styles.locationCard, sharedStyles.cornersA]}>
        <Text style={styles.locationLabel}>Your location</Text>
        <Text style={styles.locationValue}>{getLocationText()}</Text>
      </View>

      <Pressable
        disabled={!canComplete}
        style={({ pressed }) => [
          sharedStyles.primaryButton,
          sharedStyles.cornersB,
          styles.completeButton,
          !canComplete && sharedStyles.disabled,
          pressed && sharedStyles.pressed,
        ]}
        onPress={() =>
          onComplete({
            photoUri,
            lat: location?.lat ?? null,
            lng: location?.lng ?? null,
          })
        }
      >
        <Text style={sharedStyles.primaryButtonText}>
          Complete quest (+{quest.xp} xp)
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20 },
  title: { marginBottom: 16 },
  photoBox: {
    aspectRatio: 4 / 3,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  photo: { width: '100%', height: '100%' },
  placeholder: { fontFamily: fonts.hand, fontSize: 18, color: colors.muted },
  error: {
    fontFamily: fonts.hand,
    fontSize: 16,
    color: colors.error,
    textAlign: 'center',
  },
  locationCard: {
    backgroundColor: colors.card,
    padding: 16,
    marginTop: 16,
  },
  locationLabel: {
    fontFamily: fonts.hand,
    fontSize: 16,
    color: colors.muted,
    marginBottom: 4,
  },
  locationValue: { fontFamily: fonts.hand, fontSize: 20, color: colors.text },
  completeButton: { marginTop: 'auto', marginBottom: 16 },
});
