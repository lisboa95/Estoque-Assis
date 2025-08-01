import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import DatePicker from 'react-native-date-picker';
import { useEstoque } from '../hooks/useEstoque';

export default function RelatoriosScreen() {
  const { produtos, movimentacoes, dataAtual, setDataAtual, obterRelatorioDiario } = useEstoque();
  const [tipoRelatorio, setTipoRelatorio] = useState<'estoque' | 'movimentacoes' | 'diario'>('estoque');
  const [datePickerOpen, setDatePickerOpen] = useState(false);

  const produtosComEstoque = produtos.filter(p => p.estoque > 0);
  const produtosSemEstoque = produtos.filter(p => p.estoque === 0);

  const movimentacaoesRecentes = movimentacoes.slice(0, 20);

  const totalEntradas = movimentacoes
    .filter(m => m.tipo === 'entrada')
    .reduce((acc, m) => acc + m.quantidadeCalculada, 0);

  const totalSaidas = movimentacoes
    .filter(m => m.tipo === 'saida')
    .reduce((acc, m) => acc + m.quantidadeCalculada, 0);

  const relatorioDiario = obterRelatorioDiario(dataAtual);

  const formatarData = (dataISO: string) => {
    const data = new Date(dataISO);
    return data.toLocaleDateString('pt-BR') + ' ' + data.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderEstoque = () => (
    <ScrollView style={styles.content}>
      <View style={styles.resumoContainer}>
        <View style={styles.resumoCard}>
          <Icon name="inventory" size={24} color="#2563EB" />
          <Text style={styles.resumoTitulo}>Produtos com Estoque</Text>
          <Text style={styles.resumoValor}>{produtosComEstoque.length}</Text>
        </View>
        <View style={styles.resumoCard}>
          <Icon name="inventory" size={24} color="#EF4444" />
          <Text style={styles.resumoTitulo}>Produtos sem Estoque</Text>
          <Text style={styles.resumoValor}>{produtosSemEstoque.length}</Text>
        </View>
      </View>

      <View style={styles.secaoContainer}>
        <Text style={styles.secaoTitulo}>Produtos com Estoque</Text>
        {produtosComEstoque.length === 0 ? (
          <Text style={styles.textoVazio}>Nenhum produto com estoque</Text>
        ) : (
          produtosComEstoque.map(produto => (
            <View key={produto.id} style={styles.produtoRelatorioCard}>
              <View style={styles.produtoRelatorioInfo}>
                <Text style={styles.produtoRelatorioNome}>{produto.nome}</Text>
                <Text style={styles.produtoRelatorioCategoria}>{produto.categoria}</Text>
              </View>
              <Text style={styles.produtoRelatorioEstoque}>
                {produto.tipo === 'congelado' 
                  ? `${produto.estoque.toFixed(1)} kg`
                  : `${produto.estoque} un`
                }
              </Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );

  const renderMovimentacoes = () => (
    <ScrollView style={styles.content}>
      <View style={styles.resumoContainer}>
        <View style={styles.resumoCard}>
          <Icon name="trending-up" size={24} color="#10B981" />
          <Text style={styles.resumoTitulo}>Total Entradas</Text>
          <Text style={styles.resumoValor}>{totalEntradas.toFixed(1)} kg</Text>
        </View>
        <View style={styles.resumoCard}>
          <Icon name="trending-down" size={24} color="#EF4444" />
          <Text style={styles.resumoTitulo}>Total Saídas</Text>
          <Text style={styles.resumoValor}>{totalSaidas.toFixed(1)} kg</Text>
        </View>
      </View>

      <View style={styles.secaoContainer}>
        <Text style={styles.secaoTitulo}>Movimentações Recentes</Text>
        {movimentacaoesRecentes.length === 0 ? (
          <Text style={styles.textoVazio}>Nenhuma movimentação registrada</Text>
        ) : (
          movimentacaoesRecentes.map(movimentacao => (
            <View key={movimentacao.id} style={styles.movimentacaoCard}>
              <View style={styles.movimentacaoHeader}>
                <View style={[
                  styles.movimentacaoTipo,
                  movimentacao.tipo === 'entrada' ? styles.tipoEntrada : styles.tipoSaida
                ]}>
                  <Icon 
                    name={movimentacao.tipo === 'entrada' ? 'trending-up' : 'trending-down'} 
                    size={16} 
                    color="#FFFFFF" 
                  />
                </View>
                <View style={styles.movimentacaoInfo}>
                  <Text style={styles.movimentacaoProduto}>{movimentacao.produtoNome}</Text>
                  <Text style={styles.movimentacaoData}>{formatarData(movimentacao.data)}</Text>
                </View>
                <Text style={styles.movimentacaoQuantidade}>
                  {movimentacao.quantidade} → {movimentacao.quantidadeCalculada.toFixed(1)} kg
                </Text>
              </View>
              {movimentacao.observacao && (
                <Text style={styles.movimentacaoObservacao}>{movimentacao.observacao}</Text>
              )}
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );

  const renderRelatorioDiario = () => (
    <ScrollView style={styles.content}>
      <TouchableOpacity
        style={styles.dateSelector}
        onPress={() => setDatePickerOpen(true)}
      >
        <Icon name="event" size={20} color="#2563EB" />
        <View style={styles.dateInfo}>
          <Text style={styles.dateText}>
            {dataAtual.toLocaleDateString('pt-BR')}
          </Text>
          <Text style={styles.dateLabel}>Data do relatório</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.resumoContainer}>
        <View style={styles.resumoCard}>
          <Icon name="description" size={24} color="#2563EB" />
          <Text style={styles.resumoTitulo}>Total Movimentações</Text>
          <Text style={styles.resumoValor}>{relatorioDiario.totalMovimentacoes}</Text>
        </View>
      </View>

      <View style={styles.secaoContainer}>
        <Text style={styles.secaoTitulo}>Produtos Congelados</Text>
        <View style={styles.resumoContainer}>
          <View style={styles.resumoCard}>
            <Icon name="trending-up" size={20} color="#10B981" />
            <Text style={styles.resumoTitulo}>Entradas</Text>
            <Text style={styles.resumoValor}>{relatorioDiario.congelados.entradas.toFixed(1)} kg</Text>
          </View>
          <View style={styles.resumoCard}>
            <Icon name="trending-down" size={20} color="#EF4444" />
            <Text style={styles.resumoTitulo}>Saídas</Text>
            <Text style={styles.resumoValor}>{relatorioDiario.congelados.saidas.toFixed(1)} kg</Text>
          </View>
        </View>
      </View>

      <View style={styles.secaoContainer}>
        <Text style={styles.secaoTitulo}>Produtos Assados</Text>
        <View style={styles.resumoContainer}>
          <View style={styles.resumoCard}>
            <Icon name="trending-up" size={20} color="#10B981" />
            <Text style={styles.resumoTitulo}>Entradas</Text>
            <Text style={styles.resumoValor}>{relatorioDiario.assados.entradas} un</Text>
          </View>
          <View style={styles.resumoCard}>
            <Icon name="trending-down" size={20} color="#EF4444" />
            <Text style={styles.resumoTitulo}>Saídas</Text>
            <Text style={styles.resumoValor}>{relatorioDiario.assados.saidas} un</Text>
          </View>
        </View>
      </View>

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
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Icon name="assessment" size={24} color="#2563EB" />
        <Text style={styles.titulo}>Relatórios</Text>
      </View>

      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[
            styles.toggleBotao,
            tipoRelatorio === 'estoque' && styles.toggleBotaoAtivo
          ]}
          onPress={() => setTipoRelatorio('estoque')}
        >
          <Text style={[
            styles.toggleTexto,
            tipoRelatorio === 'estoque' && styles.toggleTextoAtivo
          ]}>
            Estoque
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.toggleBotao,
            tipoRelatorio === 'movimentacoes' && styles.toggleBotaoAtivo
          ]}
          onPress={() => setTipoRelatorio('movimentacoes')}
        >
          <Text style={[
            styles.toggleTexto,
            tipoRelatorio === 'movimentacoes' && styles.toggleTextoAtivo
          ]}>
            Movimentações
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.toggleBotao,
            tipoRelatorio === 'diario' && styles.toggleBotaoAtivo
          ]}
          onPress={() => setTipoRelatorio('diario')}
        >
          <Text style={[
            styles.toggleTexto,
            tipoRelatorio === 'diario' && styles.toggleTextoAtivo
          ]}>
            Diário
          </Text>
        </TouchableOpacity>
      </View>

      {tipoRelatorio === 'estoque' 
        ? renderEstoque() 
        : tipoRelatorio === 'movimentacoes' 
        ? renderMovimentacoes()
        : renderRelatorioDiario()
      }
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
  toggleContainer: {
    flexDirection: 'row',
    margin: 16,
    backgroundColor: '#E5E7EB',
    borderRadius: 8,
    padding: 4,
  },
  toggleBotao: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  toggleBotaoAtivo: {
    backgroundColor: '#2563EB',
  },
  toggleTexto: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  toggleTextoAtivo: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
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
  resumoContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  resumoCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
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
  resumoTitulo: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 4,
  },
  resumoValor: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  secaoContainer: {
    marginBottom: 24,
  },
  secaoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 12,
  },
  textoVazio: {
    textAlign: 'center',
    color: '#6B7280',
    fontStyle: 'italic',
    paddingVertical: 20,
  },
  produtoRelatorioCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  produtoRelatorioInfo: {
    flex: 1,
  },
  produtoRelatorioNome: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  produtoRelatorioCategoria: {
    fontSize: 12,
    color: '#6B7280',
  },
  produtoRelatorioEstoque: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  movimentacaoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  movimentacaoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  movimentacaoTipo: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipoEntrada: {
    backgroundColor: '#10B981',
  },
  tipoSaida: {
    backgroundColor: '#EF4444',
  },
  movimentacaoInfo: {
    flex: 1,
  },
  movimentacaoProduto: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  movimentacaoData: {
    fontSize: 12,
    color: '#6B7280',
  },
  movimentacaoQuantidade: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  movimentacaoObservacao: {
    fontSize: 14,
    color: '#6B7280',
    fontStyle: 'italic',
    marginTop: 8,
    paddingLeft: 44,
  },
});