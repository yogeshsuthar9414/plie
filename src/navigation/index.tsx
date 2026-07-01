import React, { useEffect } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import Auth from './stacks/Auth'
import { navigationRef } from './gotoLogin'
import { useDispatch, useSelector } from 'react-redux'
import Main from './stacks/Main'
import storageService from '../services/storage/storageService'
import { login } from '../store/slices/authSlice'

const RootNavigator = () => {

  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state: any) => state.auth.isLoggedIn);

  useEffect(() => {
    const initialize = async () => {
      const token = await storageService.provideToken();

      if (token) {
        dispatch(login());
      }
    };

    initialize();
  }, []);


  return (
    <NavigationContainer ref={navigationRef}>
      {isLoggedIn ? (
        <Main />
      ) : (
        <Auth />
      )}
    </NavigationContainer>
  )
}

export default RootNavigator