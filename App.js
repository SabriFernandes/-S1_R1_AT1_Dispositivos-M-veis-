import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput,
  TouchableOpacity, StyleSheet, Alert, ImageBackground, KeyboardAvoidingView,
  Platform, Keyboard
} from 'react-native';


export default function App() {
  const [email, setEmail] = useState();
  const [senha, setSenha] = useState();
  const [tecladoAberto, setTecladoAberto] = useState(false);

  useEffect(() => {//Sempre estara observando
    const showListener = Keyboard.addListener('keyboardDidShow', () => {
      setTecladoAberto(true);
      // Quando for verdadeiro ira subir
    });

    const hideListener = Keyboard.addListener('keyboardDidHide', () => {
      setTecladoAberto(false);
      // Quando for falso ira descer
    });

    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, []);

  const realizarLogin = () => {

    // let result = email === '' || senha === '' ? "Tudo ok" : "Algo errado"
    if (email === '' || senha === '') {
      Alert.alert('Preencha todos os campos')
    } else {
      Alert.alert('Bem-vindo(a)', email)
    }
  }
  return (
    <KeyboardAvoidingView
      style={styles.safeArea}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20} >

      <ImageBackground source={require('./assets/viagem2.png')} resizeMode='cover' style={styles.fundo}>
         <View style={[styles.container, {height: tecladoAberto ? "100%" : "50%"}]}> 
          { /*Para subir no momento do teclado, quando a porta abrir você dá um grito(exemplo) */}
          <Text style={styles.titulo}>Log In</Text>

          <TextInput placeholder="Digite seu e-mail"
            style={styles.input}
            onChangeText={setEmail}
            keyboardType='email-address' />

          <TextInput
            placeholder='Digite sua senha'
            style={styles.input}
            secureTextEntry={true}//Para cobrir os butãozinhos
            onChangeText={setSenha} />

          <View style={styles.viewForgot}>
            <Text style={styles.textForgot}>Forgot Password?</Text>
          </View>

          <TouchableOpacity
            style={styles.botao}
            onPress={realizarLogin}>
            <Text style={styles.textoBotao}>Log In</Text>
          </TouchableOpacity>

        </View>
      </ImageBackground>
    </KeyboardAvoidingView >
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0000'
  },

  fundo: {
    flex: 1
  },

  container: {
    width: "100%",
    justifyContent: "flex-end",
    paddingLeft: 20,
    paddingBottom: 30,
    paddingRight: 20
  },

  titulo: {
    fontSize: 20
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#000000",
    marginTop: 10,
    borderRadius: 5,
    paddingLeft: 20
  },

  viewForgot: {
    width: "100%",
    marginTop: 10,
    alignItems: "flex-end"
  },

  botao: {
    width: "100%",
    backgroundColor: "#000000",
    borderRadius: 20,
    height: 40,
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center"
  },

  textoBotao:{
    color: "#ffffff"
  }

});
