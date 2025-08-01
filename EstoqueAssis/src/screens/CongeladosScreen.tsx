import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import DatePicker from 'react-native-date-picker';
import { useEstoque } from '../hooks/useEstoque';
import { categoriasCongelados } from '../data/produtos';

export default function CongeladosScreen() {
  const { produtos, adicionarMovimentacao, obterProdutosPorTipo, dataAtual, setDataAtual } = useEstoque();
  const [modalVisible, setModalVisible] = useState(false);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState<string>('');
  const [quantidade, setQuantidade] = useState('');
  const [tipoOperacao, setTipoOperacao] = useState<'entrada' | 'saida'>('entrada');
  const [observacao, setObservacao] = useState('');

  const produtosCongelados = obterProdutosPorTipo('congelado');

  const abrirModal = (produtoId: string, tipo: 'entrada' | 'saida') => {
    setProdutoSelecionado(produtoId);
    setTipoOperacao(tipo);
    setQuantidade('');
    setObservacao('');
    setModalVisible(true);
  };

  const confirmarOperacao = () => {
    if (!quantidade || isNaN(Number(quantidade))) {
      Alert.alert('Erro', 'Por favor, insira uma quantidade válida');
      return;
    }

    adicionarMovimentacao(
      produtoSelecionado,
      Number(quantidade),
      tipoOperacao,
      observacao,
      dataAtual
    );

    setModalVisible(false);
    Alert.alert(
      'Sucesso',
      `${tipoOperacao === 'entrada' ? 'Entrada' : 'Saída'} registrada com sucesso!`
    );
  };

  const renderProduto = (produto: any) => {
    const multiplicadorTexto = produto.multiplicador === 1 
      ? 'un' 
      : `x${produto.multiplicador}`;

    return (
      <View key={produto.id} style={styles.produtoCard}>
        <View style={styles.produtoInfo}>
          <Text style={styles.produtoNome}>{produto.nome}</Text>
          <Text style={styles.produtoMultiplicador}>{multiplicadorTexto}</Text>
          <Text style={styles.produtoEstoque}>
            Estoque: {produto.estoque.toFixed(1)} kg
          </Text>
        </View>
        <View style={styles.botoes}>
          <TouchableOpacity
            style={[styles.botao, styles.botaoEntrada]}
            onPress={() => abrirModal(produto.id, 'entrada')}
          >
            <Icon name="add" size={16} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.botao, styles.botaoSaida]}
            onPress={() => abrirModal(produto.id, 'saida')}
          >
            <Icon name="remove" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Icon name="ac-unit" size={24} color="#2563EB" />
        <Text style={styles.titulo}>Produtos Congelados</Text>
      </View>

      <TouchableOpacity
        style={styles.dateSelector}
        onPress={() => setDatePickerOpen(true)}
      >
        <Icon name="event" size={20} color="#2563EB" />
        <View style={styles.dateInfo}>
          <Text style={styles.dateText}>
            {dataAtual.toLocaleDateString('pt-BR')}
          </Text>
          <Text style={styles.dateLabel}>Data dos lançamentos</Text>
        </View>
      </TouchableOpacity>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {categoriasCongelados.map((categoria, index) => (
          <View key={index} style={styles.categoriaContainer}>
            <Text style={styles.categoriaTitulo}>{categoria.nome}</Text>
            {categoria.produtos.map(produtoBase => {
              const produto = produtosCongelados.find(
                p => p.nome === produtoBase.nome
              );
              return produto ? renderProduto(produto) : null;
            })}
          </View>
        ))}
      </ScrollView>

      <DatePicker
        modal
        open={datePickerOpen}
        date={dataAtual}
        mode="date"
        locale="pt"
        title="Selecionar Data"
        confirmText="Confirmar"
        cancelText="Cancelar"
        onConfirm={(date) => {
          setDatePickerOpen(false);
          setDataAtual(date);
        }}
        onCancel={() => {
          setDatePickerOpen(false);
        }}
      />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>
              {tipoOperacao === 'entrada' ? 'Adicionar Estoque' : 'Remover Estoque'}
            </Text>

            <View style={styles.modalInput}>
              <Text style={styles.modalLabel}>Quantidade:</Text>
              <TextInput
                style={styles.input}
                value={quantidade}
                onChangeText={setQuantidade}
                placeholder="0"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.modalInput}>
              <Text style={styles.modalLabel}>Observação (opcional):</Text>
              <TextInput
                style={styles.input}
                value={observacao}
                onChangeText={setObservacao}
                placeholder="Observações sobre a movimentação"
                multiline
              />
            </View>

            <View style={styles.modalBotoes}>
              <TouchableOpacity
                style={[styles.modalBotao, styles.modalBotaoCancelar]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalBotaoTexto}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.modalBotao,
                  tipoOperacao === 'entrada' ? styles.modalBotaoEntrada : styles.modalBotaoSaida
                ]}
                onPress={confirmarOperacao}
              >
                <Text style={styles.modalBotaoTexto}>
                  {tipoOperacao === 'entrada' ? 'Adicionar' : 'Remover'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    margin: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  dateInfo: {
    marginLeft: 12,
    flex: 1,
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  dateLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  categoriaContainer: {
    marginVertical: 16,
  },
  categoriaTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  produtoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  produtoInfo: {
    flex: 1,
  },
  produtoNome: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  produtoMultiplicador: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  produtoEstoque: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  botoes: {
    flexDirection: 'row',
    gap: 8,
  },
  botao: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoEntrada: {
    backgroundColor: '#10B981',
  },
  botaoSaida: {
    backgroundColor: '#EF4444',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    margin: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 24,
  },
  modalInput: {
    marginBottom: 16,
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1F2937',
  },
  modalBotoes: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  modalBotao: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalBotaoCancelar: {
    backgroundColor: '#6B7280',
  },
  modalBotaoEntrada: {
    backgroundColor: '#10B981',
  },
  modalBotaoSaida: {
    backgroundColor: '#EF4444',
  },
  modalBotaoTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});