import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useEstoque } from '../hooks/useEstoque';

interface ConfiguracoesScreenProps {
  navigation: any;
}

export default function ConfiguracoesScreen({ navigation }: ConfiguracoesScreenProps) {
  const { limparDados } = useEstoque();

  const fazerLogout = () => {
    Alert.alert(
      'Confirmar Logout',
      'Deseja realmente sair do aplicativo?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: () => navigation.replace('Login')
        }
      ]
    );
  };

  const exportarDados = () => {
    Alert.alert(
      'Exportar Dados',
      'Funcionalidade em desenvolvimento. Em breve você poderá exportar seus dados para backup.',
      [{ text: 'OK' }]
    );
  };

  const importarDados = () => {
    Alert.alert(
      'Importar Dados',
      'Funcionalidade em desenvolvimento. Em breve você poderá importar dados de backup.',
      [{ text: 'OK' }]
    );
  };

  const confirmarLimparDados = () => {
    Alert.alert(
      'Limpar Dados',
      'ATENÇÃO: Esta ação irá apagar todos os dados de estoque e movimentações. Esta ação não pode ser desfeita.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpar Tudo',
          style: 'destructive',
          onPress: async () => {
            await limparDados();
            Alert.alert('Sucesso', 'Dados limpos com sucesso!');
          }
        }
      ]
    );
  };

  const mostrarSobre = () => {
    Alert.alert(
      'Sobre o Estoque Assis',
      'Versão 1.0.0\n\nSistema de gestão de estoque para padarias.\n\nDesenvolvido para controle eficiente de produtos congelados e assados.',
      [{ text: 'OK' }]
    );
  };

  const ConfigItem = ({ 
    iconName, 
    titulo, 
    descricao, 
    onPress, 
    cor = '#374151',
    corFundo = '#FFFFFF' 
  }: {
    iconName: string;
    titulo: string;
    descricao: string;
    onPress: () => void;
    cor?: string;
    corFundo?: string;
  }) => (
    <TouchableOpacity 
      style={[styles.configItem, { backgroundColor: corFundo }]} 
      onPress={onPress}
    >
      <View style={styles.configIcon}>
        <Icon name={iconName} size={20} color={cor} />
      </View>
      <View style={styles.configTexto}>
        <Text style={[styles.configTitulo, { color: cor }]}>{titulo}</Text>
        <Text style={styles.configDescricao}>{descricao}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Icon name="settings" size={24} color="#2563EB" />
        <Text style={styles.titulo}>Configurações</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Conta</Text>
          <ConfigItem
            iconName="person"
            titulo="Perfil do Usuário"
            descricao="Usuário: admin"
            onPress={() => Alert.alert('Perfil', 'Funcionalidade em desenvolvimento')}
          />
        </View>

        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Dados</Text>
          <ConfigItem
            iconName="file-download"
            titulo="Exportar Dados"
            descricao="Fazer backup dos dados do estoque"
            onPress={exportarDados}
            cor="#10B981"
          />
          <View style={styles.separador} />
          <ConfigItem
            iconName="file-upload"
            titulo="Importar Dados"
            descricao="Restaurar dados de um backup"
            onPress={importarDados}
            cor="#F59E0B"
          />
          <View style={styles.separador} />
          <ConfigItem
            iconName="delete"
            titulo="Limpar Dados"
            descricao="Apagar todos os dados do estoque"
            onPress={confirmarLimparDados}
            cor="#EF4444"
            corFundo="#FEF2F2"
          />
        </View>

        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Aplicativo</Text>
          <ConfigItem
            iconName="info"
            titulo="Sobre"
            descricao="Informações sobre o aplicativo"
            onPress={mostrarSobre}
            cor="#6B7280"
          />
          <View style={styles.separador} />
          <ConfigItem
            iconName="logout"
            titulo="Sair"
            descricao="Fazer logout do aplicativo"
            onPress={fazerLogout}
            cor="#EF4444"
          />
        </View>

        <View style={styles.rodape}>
          <Text style={styles.rodapeTexto}>Estoque Assis v1.0.0</Text>
          <Text style={styles.rodapeTexto}>Sistema de Gestão de Estoque</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 12,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  secao: {
    marginTop: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  secaoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  configItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  configIcon: {
    marginRight: 16,
  },
  configTexto: {
    flex: 1,
  },
  configTitulo: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  configDescricao: {
    fontSize: 14,
    color: '#6B7280',
  },
  separador: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginLeft: 52,
  },
  rodape: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  rodapeTexto: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});