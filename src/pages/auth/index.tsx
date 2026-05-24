import React, { useState } from 'react';
import {
  View,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  Text,
  StyleSheet,
} from 'react-native';
import { AUTH_CONSTANTS } from './constants';
import { validateLogin, validatePassword } from './validations';
import MainButton from '@/components/Buttons/MainButton';
import TextField from '@/components/FormFields/TextField';
import tw from '@/lib/tailwind';

// High-fidelity rendering of the digital/pixelated plus/cross logo
const DigitalPlus: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color = '#6254e3',
}) => {
  const pixelSize = size / 3;
  return (
    <View style={{ width: size, height: size, position: 'relative' }}>
      {/* Top pixel */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: pixelSize,
          width: pixelSize,
          height: pixelSize,
          backgroundColor: color,
        }}
      />
      {/* Left pixel */}
      <View
        style={{
          position: 'absolute',
          top: pixelSize,
          left: 0,
          width: pixelSize,
          height: pixelSize,
          backgroundColor: color,
        }}
      />
      {/* Center pixel */}
      <View
        style={{
          position: 'absolute',
          top: pixelSize,
          left: pixelSize,
          width: pixelSize,
          height: pixelSize,
          backgroundColor: color,
        }}
      />
      {/* Right pixel */}
      <View
        style={{
          position: 'absolute',
          top: pixelSize,
          left: pixelSize * 2,
          width: pixelSize,
          height: pixelSize,
          backgroundColor: color,
        }}
      />
      {/* Bottom pixel */}
      <View
        style={{
          position: 'absolute',
          top: pixelSize * 2,
          left: pixelSize,
          width: pixelSize,
          height: pixelSize,
          backgroundColor: color,
        }}
      />
    </View>
  );
};

// Subtle background pattern to mimic the leaf/cross textures in the mockup
const BackgroundPattern: React.FC = () => {
  return (
    <View
      style={[StyleSheet.absoluteFill, { overflow: 'hidden', opacity: 0.03 }]}
      pointerEvents="none"
    >
      <View style={tw`flex-row flex-wrap justify-between p-4`}>
        {Array.from({ length: 120 }).map((_, i) => (
          <View key={i} style={{ margin: 16, transform: [{ rotate: '45deg' }] }}>
            <DigitalPlus size={12} color="#6254e3" />
          </View>
        ))}
      </View>
    </View>
  );
};

// Thick semi-transparent white abstract outlines on the right panel
const GeometricShapes: React.FC = () => {
  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
      {/* Triangular shape outline */}
      <View
        style={{
          position: 'absolute',
          top: '12%',
          right: '8%',
          width: 320,
          height: 240,
          borderWidth: 8,
          borderColor: 'rgba(255, 255, 255, 0.1)',
          borderRadius: 48,
          transform: [{ rotate: '28deg' }, { skewX: '-8deg' }],
        }}
      />
      {/* Overlapping polygon outline at the bottom left */}
      <View
        style={{
          position: 'absolute',
          bottom: '-12%',
          left: '-12%',
          width: 460,
          height: 460,
          borderWidth: 8,
          borderColor: 'rgba(255, 255, 255, 0.1)',
          borderRadius: 80,
          transform: [{ rotate: '-22deg' }],
        }}
      />
      {/* Parallel graphic divider lines inside the bottom shape */}
      <View
        style={{
          position: 'absolute',
          bottom: '-6%',
          left: '12%',
          width: 8,
          height: 320,
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          transform: [{ rotate: '-22deg' }],
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: '16%',
          left: '-6%',
          width: 260,
          height: 8,
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          transform: [{ rotate: '-22deg' }],
        }}
      />
    </View>
  );
};

const Login: React.FC = () => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ login: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    Keyboard.dismiss();
    const loginError = validateLogin(login);
    const passwordError = validatePassword(password);

    if (loginError || passwordError) {
      setErrors({ login: loginError, password: passwordError });
      return;
    }

    setErrors({ login: '', password: '' });
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      Alert.alert('Sucesso', 'Login efetuado com sucesso!');
    }, 1500);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={tw`flex-1 flex-row bg-white`}>
        {/* Left Column - Login Form */}
        <View style={tw`flex-1 justify-between p-8 bg-white relative`}>
          <BackgroundPattern />

          {/* Top Row - Brand Logo */}
          <View style={tw`self-start p-4`}>
            <DigitalPlus size={28} color="#6254e3" />
          </View>

          {/* Central Container - Form */}
          <KeyboardAvoidingView
            style={tw`justify-center items-start w-full max-w-[420px] self-center px-4`}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          >
            {/* Header / Brand Title */}
            <View style={tw`mb-8`}>
              <View style={tw`flex-row items-center flex-wrap mb-1`}>
                <Text style={tw`text-3xl font-light text-gray-500`}>
                  {AUTH_CONSTANTS.TITLE_PREFIX}{' '}
                </Text>
                <View style={tw`flex-row items-center ml-2`}>
                  <Text style={tw`text-3xl font-extrabold text-[#6254e3]`}>t</Text>
                  <View style={tw`mx-1`}>
                    <DigitalPlus size={18} color="#6254e3" />
                  </View>
                  <Text style={tw`text-3xl font-extrabold text-gray-800`}>
                    saúde
                  </Text>
                </View>
              </View>
              <Text style={tw`text-sm font-semibold text-gray-400 tracking-wide`}>
                {AUTH_CONSTANTS.SUBTITLE}
              </Text>
            </View>

            {/* Form Fields */}
            <View style={tw`w-full`}>
              <View style={tw`mb-4`}>
                <TextField
                  label={AUTH_CONSTANTS.LOGIN_LABEL}
                  placeholder={AUTH_CONSTANTS.LOGIN_PLACEHOLDER}
                  value={login}
                  onChangeText={(text: string) => {
                    setLogin(text);
                    if (errors.login) setErrors(prev => ({ ...prev, login: '' }));
                  }}
                  errorMessage={errors.login}
                  inputProps={{
                    autoCapitalize: 'none',
                    returnKeyType: 'next',
                  }}
                />
              </View>

              <View style={tw`mb-6`}>
                <TextField
                  label={AUTH_CONSTANTS.PASSWORD_LABEL}
                  placeholder={AUTH_CONSTANTS.PASSWORD_PLACEHOLDER}
                  value={password}
                  onChangeText={(text: string) => {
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

              {/* Login Button */}
              <View style={tw`mt-2`}>
                <MainButton
                  onPress={handleLogin}
                  loading={loading}
                  style={{
                    backgroundColor: '#6254e3',
                    height: 52,
                    borderRadius: 6,
                  }}
                  textStyle={tw`text-white font-extrabold text-base tracking-wider`}
                >
                  {AUTH_CONSTANTS.LOGIN_BUTTON}
                </MainButton>
              </View>
            </View>
          </KeyboardAvoidingView>

          {/* Bottom Row - Footer Info */}
          <Text
            style={tw`text-xs font-black text-[#6254e3] self-center tracking-wider opacity-90 p-4`}
          >
            {AUTH_CONSTANTS.FOOTER_TEXT}
          </Text>
        </View>

        {/* Right Column - Brand & Abstract Art */}
        <View style={tw`hidden md:flex flex-1 bg-[#6254e3] relative`}>
          <GeometricShapes />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default Login;
