import React, {useState, useEffect} from 'react';
import { StyleSheet, Text, View,Button, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TelaLogin from './telas/TelaLogin';
import { pegarTokenDoCelular, salvarTokenNoCelular } from './servicos/authService';

export default function App() {
  const [usuarioEstaLogado, setUsuarioEstaLogado] = useState(false);
  const [verificandoToken, setVerificandoToken] = useState(true);
  // Assim que o app abre, verifica se já existe um token gravado
  useEffect(() => {
    const verificarAcesso = async () => {
    const token = await pegarTokenDoCelular();
    if(token) {
      setUsuarioEstaLogado(true);
    }
    setVerificandoToken(false);
  };
  
  verificarAcesso();
}, []);

//Função para fazer Logout (Apagar o token)
const sairDoSistema = async () => {
  await salvarTokenNoCelular(''); // Limpa o token deixa vazio
  setUsuarioEstaLogado(false);
};
// Se o app ainda estiver lendo a memória do celular
if (verificandoToken) {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#4CAF50"/>
    </View>
  );
}

// Se o usuário não estiver logado, mostra a tela de login
if(!usuarioEstaLogado) {
  return (
    <TelaLogin aoLogarComSucesso={() => setUsuarioEstaLogado(true)}/>
  );
}

// Se passou pelos IFs acima, o usuário está logado! Mostramos a tela principal.
return (
  <View style={styles.container}>
    <Ionicons name="checkmark-circle" size={60} color="#4CAF50" style={styles.icon} />
    <Text style={styles.welcomeText}>Bem-vindo ao Sistema Interno! 🎉</Text>
    <Text style={styles.tokenText}>Seu token está salvo e validado. ✅</Text>
    <View style={styles.buttonContainer}>
      <Button title='Sair do App' onPress={sairDoSistema} color="#FF5722"/>
    </View>
  </View>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e8f5e8',
    padding: 20,
  },
  icon: {
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2e7d32',
    textAlign: 'center',
    marginBottom: 10,
  },
  tokenText: {
    fontSize: 18,
    color: '#388e3c',
    textAlign: 'center',
    marginBottom: 30,
  },
  buttonContainer: {
    width: '80%',
  },
});
