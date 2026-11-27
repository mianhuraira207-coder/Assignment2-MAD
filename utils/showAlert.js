import { Alert, Platform } from 'react-native';

// Alert.alert does not work in the web browser, so use window.alert there.
export default function showAlert(title, message) {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
}