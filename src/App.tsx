import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import RootNavigator from './navigation';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './store';
import Toast from "react-native-toast-message";

function App() {

  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <RootNavigator />
      </Provider>

      <Toast />
    </SafeAreaProvider>
  );
}


export default App;
