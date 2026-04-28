import React, {useState} from 'react';
import {View, Text, TextInput, ActivityIndicator, Alert, TouchableOpacity, StyleSheet} from "react-native";
import { Ionicons } from '@expo/vector-icons';
//importa o serviço de autenticação
import {fazerLogin, salvarTokenNoCelular} from '../servicos/authService';

export default function TelaLogin({ aoLogarComSucesso}) {
    //ViewModel: Nossas variáveis de estado
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [carregando, setCarregando] = useState(false);

    //Função disparada ao clicar no botão Entrar
    const botaoEntrarPressionado = async () => {
        // Validação mínima
        if (email ==='' || senha ==='') {
            Alert.alert("Atenção","Preencha todos os campos!");
            return;
        }
    
    setCarregando(true); //spinner carregando

    try{
        //chama o Model para ir na API
        const tokenRecebido = await fazerLogin(email, senha);

        //chama o Model para salvar o token
        await salvarTokenNoCelular(tokenRecebido);

        //avisa o aplicativo que deu tudo certo para trocar de tela
        aoLogarComSucesso();
    } catch (erro){
        //se a API retornar erro (senha errada), mostra um alerta
        Alert.alert("Erro", erro.message);
    } finally {
        setCarregando(false); //para o spinner
    }
};

//View: O que aparece na tela
return (
    <View style={styles.container}>
        <Ionicons name="person" size={50} color="#333" style={styles.icon} />
        <Text style={styles.title}>Login</Text>
        
        <TextInput
        style={styles.input}
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        />
        <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry={true} //Esconde a senha com asteriscos
        />
        {/* Renderização condicional: se estiver carregando, mostra a spinner, senão mostra*/}
        {carregando ? (
            <ActivityIndicator size="large" color="#4CAF50"/>
        ) : (
            <TouchableOpacity
            style={styles.button}
            onPress={botaoEntrarPressionado}
            >
            <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>
        )}
    </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    icon: {
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 40,
    },
    input: {
        width: '100%',
        height: 50,
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        backgroundColor: '#fff',
        fontSize: 16,
    },
    button: {
        width: '100%',
        height: 50,
        backgroundColor: '#4CAF50',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
