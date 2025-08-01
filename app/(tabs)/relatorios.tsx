import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChartPie as PieChart, Calendar, TrendingUp, TrendingDown, Package, FileText } from 'lucide-react-native';
import { useEstoque } from '@/hooks/useEstoque';
import DateSelector from '@/components/DateSelector';

export default function RelatoriosScreen() {
  const { produtos, movimentacoes, dataAtual, setDataAtual, obterRelatorioDiario } = useEstoque();
  const [tipoRelatorio, setTipoRelatorio] = useState<'estoque' | 'movimentacoes' | 'diario'>('estoque');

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
          <Package size={24} color="#2563EB" />
          <Text style={styles.resumoTitulo}>Produtos com Estoque</Text>
          <Text style={styles.resumoValor}>{produtosComEstoque.length}</Text>
        </View>
        <View style={styles.resumoCard}>
          <Package size={24} color="#EF4444" />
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

      <View style={styles.secaoContainer}>
        <Text style={styles.secaoTitulo}>Produtos sem Estoque</Text>
        {produtosSemEstoque.length === 0 ? (
          <Text style={styles.textoVazio}>Todos os produtos têm estoque</Text>
        ) : (
          produtosSemEstoque.slice(0, 10).map(produto => (
            <View key={produto.id} style={styles.produtoSemEstoqueCard}>
              <Text style={styles.produtoSemEstoqueNome}>{produto.nome}</Text>
              <Text style={styles.produtoSemEstoqueCategoria}>{produto.categoria}</Text>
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
          <TrendingUp size={24} color="#10B981" />
          <Text style={styles.resumoTitulo}>Total Entradas</Text>
          <Text style={styles.resumoValor}>{totalEntradas.toFixed(1)} kg</Text>
        </View>
        <View style={styles.resumoCard}>
          <TrendingDown size={24} color="#EF4444" />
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
                  {movimentacao.tipo === 'entrada' ? (
                    <TrendingUp size={16} color="#FFFFFF" />
                  ) : (
                    <TrendingDown size={16} color="#FFFFFF" />
                  )}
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
      <DateSelector
        selectedDate={dataAtual}
        onDateChange={setDataAtual}
      />

      <View style={styles.resumoContainer}>
        <View style={styles.resumoCard}>
          <FileText size={24} color="#2563EB" />
          <Text style={styles.resumoTitulo}>Total Movimentações</Text>
          <Text style={styles.resumoValor}>{relatorioDiario.totalMovimentacoes}</Text>
        </View>
      </View>

      <View style={styles.secaoContainer}>
        <Text style={styles.secaoTitulo}>Produtos Congelados</Text>
        <View style={styles.resumoContainer}>
          <View style={styles.resumoCard}>
            <TrendingUp size={20} color="#10B981" />
            <Text style={styles.resumoTitulo}>Entradas</Text>
            <Text style={styles.resumoValor}>{relatorioDiario.congelados.entradas.toFixed(1)} kg</Text>
          </View>
          <View style={styles.resumoCard}>
            <TrendingDown size={20} color="#EF4444" />
            <Text style={styles.resumoTitulo}>Saídas</Text>
            <Text style={styles.resumoValor}>{relatorioDiario.congelados.saidas.toFixed(1)} kg</Text>
          </View>
        </View>
        
        {relatorioDiario.congelados.movimentacoes.length === 0 ? (
          <Text style={styles.textoVazio}>Nenhuma movimentação de produtos congelados</Text>
        ) : (
          relatorioDiario.congelados.movimentacoes.map(movimentacao => (
            <View key={movimentacao.id} style={styles.movimentacaoCard}>
              <View style={styles.movimentacaoHeader}>
                <View style={[
                  styles.movimentacaoTipo,
                  movimentacao.tipo === 'entrada' ? styles.tipoEntrada : styles.tipoSaida
                ]}>
                  {movimentacao.tipo === 'entrada' ? (
                    <TrendingUp size={16} color="#FFFFFF" />
                  ) : (
                    <TrendingDown size={16} color="#FFFFFF" />
                  )}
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

      <View style={styles.secaoContainer}>
        <Text style={styles.secaoTitulo}>Produtos Assados</Text>
        <View style={styles.resumoContainer}>
          <View style={styles.resumoCard}>
            <TrendingUp size={20} color="#10B981" />
            <Text style={styles.resumoTitulo}>Entradas</Text>
            <Text style={styles.resumoValor}>{relatorioDiario.assados.entradas} un</Text>
          </View>
          <View style={styles.resumoCard}>
            <TrendingDown size={20} color="#EF4444" />
            <Text style={styles.resumoTitulo}>Saídas</Text>
            <Text style={styles.resumoValor}>{relatorioDiario.assados.saidas} un</Text>
          </View>
        </View>
        
        {relatorioDiario.assados.movimentacoes.length === 0 ? (
          <Text style={styles.textoVazio}>Nenhuma movimentação de produtos assados</Text>
        ) : (
          relatorioDiario.assados.movimentacoes.map(movimentacao => (
            <View key={movimentacao.id} style={styles.movimentacaoCard}>
              <View style={styles.movimentacaoHeader}>
                <View style={[
                  styles.movimentacaoTipo,
                  movimentacao.tipo === 'entrada' ? styles.tipoEntrada : styles.tipoSaida
                ]}>
                  {movimentacao.tipo === 'entrada' ? (
                    <TrendingUp size={16} color="#FFFFFF" />
                  ) : (
                    <TrendingDown size={16} color="#FFFFFF" />
                  )}
                </View>
                <View style={styles.movimentacaoInfo}>
                  <Text style={styles.movimentacaoProduto}>{movimentacao.produtoNome}</Text>
                  <Text style={styles.movimentacaoData}>{formatarData(movimentacao.data)}</Text>
                </View>
                <Text style={styles.movimentacaoQuantidade}>
                  {movimentacao.quantidade} → {movimentacao.quantidadeCalculada} un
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <PieChart size={24} color="#2563EB" />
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
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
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
  produtoSemEstoqueCard: {
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#EF4444',
  },
  produtoSemEstoqueNome: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  produtoSemEstoqueCategoria: {
    fontSize: 12,
    color: '#6B7280',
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