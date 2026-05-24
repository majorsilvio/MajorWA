import React, { useState } from 'react';
import {
  View,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  Text,
} from 'react-native';
import { AUTH_CONSTANTS } from './constants';
import { validateEmail, validatePassword } from './validations';
import MainButton from '@/components/Buttons/MainButton';
import TextField from '@/components/FormFields/TextField';
import tw from '@/lib/tailwind';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    Keyboard.dismiss();
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError });
      return;
    }

    setErrors({ email: '', password: '' });
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      Alert.alert('Sucesso', 'Login efetuado com sucesso!');
    }, 1500);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={tw`flex-1 bg-white dark:bg-[#121212] justify-center items-center px-8`}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={tw`mb-10 justify-center items-center`}>
          <Text style={tw`text-4xl font-bold text-primary mb-2 tracking-tight`}>
            {AUTH_CONSTANTS.TITLE}
          </Text>
          <Text
            style={tw`text-base text-gray-700 dark:text-gray-300 opacity-90`}
          >
            {AUTH_CONSTANTS.SUBTITLE}
          </Text>
        </View>

        <View>
          <View style={tw`mb-5`}>
            <TextField
              label="E-mail"
              placeholder={AUTH_CONSTANTS.EMAIL_PLACEHOLDER}
              value={email}
              onChangeText={(text: React.SetStateAction<string>) => {
                setEmail(text);
                if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
              }}
              inputProps={{
                keyboardType: 'email-address',
                autoCapitalize: 'none',
                returnKeyType: 'next',
              }}
              errorMessage={errors.email}
            />
          </View>

          <View style={tw`mb-2`}>
            <TextField
              label="Senha"
              placeholder={AUTH_CONSTANTS.PASSWORD_PLACEHOLDER}
              value={password}
              onChangeText={(text: React.SetStateAction<string>) => {
                setPassword(text);
                if (errors.password)
                  setErrors(prev => ({ ...prev, password: '' }));
              }}
              password={true}
              errorMessage={errors.password}
              inputProps={{
                returnKeyType: 'done',
                onSubmitEditing: handleLogin,
              }}
            />
          </View>

          <View style={tw`mt-4`}>
            <MainButton onPress={handleLogin} loading={loading}>
              {AUTH_CONSTANTS.LOGIN_BUTTON}
            </MainButton>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
};

export default Login;
