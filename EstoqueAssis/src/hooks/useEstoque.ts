import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Produto, Movimentacao } from '../types/estoque';
import { categoriasCongelados, categoriasAssados } from '../data/produtos';

interface RelatorioDiario {
  data: string;
  congelados: {
    entradas: number;
    saidas: number;
    movimentacoes: Movimentacao[];
  };
  assados: {
    entradas: number;
    saidas: number;
    movimentacoes: Movimentacao[];
  };
  totalMovimentacoes: number;
}

export function useEstoque() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [movimentacoes, setMovimentacoes] = useState<Movimentacao[]>([]);
  const [dataAtual, setDataAtual] = useState<Date>(new Date());

  // Carregar dados do AsyncStorage
  useEffect(() => {
    carregarDados();
  }, []);

  // Salvar dados no AsyncStorage sempre que houver mudanças
  useEffect(() => {
    salvarDados();
  }, [produtos, movimentacoes]);

  const carregarDados = async () => {
    try {
      const produtosSalvos = await AsyncStorage.getItem('produtos');
      const movimentacoesSalvas = await AsyncStorage.getItem('movimentacoes');

      if (produtosSalvos) {
        setProdutos(JSON.parse(produtosSalvos));
      } else {
        inicializarProdutos();
      }

      if (movimentacoesSalvas) {
        setMovimentacoes(JSON.parse(movimentacoesSalvas));
      }
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      inicializarProdutos();
    }
  };

  const salvarDados = async () => {
    try {
      await AsyncStorage.setItem('produtos', JSON.stringify(produtos));
      await AsyncStorage.setItem('movimentacoes', JSON.stringify(movimentacoes));
    } catch (error) {
      console.error('Erro ao salvar dados:', error);
    }
  };

  const inicializarProdutos = () => {
    const produtosIniciais: Produto[] = [];

    // Adicionar produtos congelados
    categoriasCongelados.forEach(categoria => {
      categoria.produtos.forEach(produto => {
        produtosIniciais.push({
          id: `congelado-${produto.nome.toLowerCase().replace(/\s+/g, '-')}`,
          nome: produto.nome,
          categoria: produto.categoria,
          multiplicador: produto.multiplicador,
          estoque: 0,
          tipo: 'congelado'
        });
      });
    });

    // Adicionar produtos assados
    categoriasAssados.forEach(categoria => {
      categoria.produtos.forEach(produto => {
        produtosIniciais.push({
          id: `assado-${produto.nome.toLowerCase().replace(/\s+/g, '-')}`,
          nome: produto.nome,
          categoria: produto.categoria,
          multiplicador: produto.multiplicador,
          estoque: 0,
          tipo: 'assado'
        });
      });
    });

    setProdutos(produtosIniciais);
  };

  const adicionarMovimentacao = (
    produtoId: string,
    quantidade: number,
    tipo: 'entrada' | 'saida',
    observacao?: string,
    data?: Date
  ) => {
    const produto = produtos.find(p => p.id === produtoId);
    if (!produto) return;

    const dataMovimentacao = data || dataAtual;
    const quantidadeCalculada = quantidade * produto.multiplicador;

    const novaMovimentacao: Movimentacao = {
      id: Date.now().toString(),
      produtoId,
      produtoNome: produto.nome,
      tipo,
      quantidade,
      quantidadeCalculada,
      data: dataMovimentacao.toISOString(),
      observacao
    };

    setMovimentacoes(prev => [novaMovimentacao, ...prev]);

    // Atualizar estoque do produto
    setProdutos(prev => prev.map(p => {
      if (p.id === produtoId) {
        const novoEstoque = tipo === 'entrada' 
          ? p.estoque + quantidadeCalculada
          : Math.max(0, p.estoque - quantidadeCalculada);
        
        return { ...p, estoque: novoEstoque };
      }
      return p;
    }));
  };

  const obterProdutosPorTipo = (tipo: 'congelado' | 'assado') => {
    return produtos.filter(p => p.tipo === tipo);
  };

  const obterRelatorioDiario = (data: Date): RelatorioDiario => {
    const dataStr = data.toISOString().split('T')[0];
    
    const movimentacoesDoDia = movimentacoes.filter(m => {
      const movData = new Date(m.data).toISOString().split('T')[0];
      return movData === dataStr;
    });

    const movimentacoesCongelados = movimentacoesDoDia.filter(m => {
      const produto = produtos.find(p => p.id === m.produtoId);
      return produto?.tipo === 'congelado';
    });

    const movimentacoesAssados = movimentacoesDoDia.filter(m => {
      const produto = produtos.find(p => p.id === m.produtoId);
      return produto?.tipo === 'assado';
    });

    const entradasCongelados = movimentacoesCongelados
      .filter(m => m.tipo === 'entrada')
      .reduce((acc, m) => acc + m.quantidadeCalculada, 0);

    const saidasCongelados = movimentacoesCongelados
      .filter(m => m.tipo === 'saida')
      .reduce((acc, m) => acc + m.quantidadeCalculada, 0);

    const entradasAssados = movimentacoesAssados
      .filter(m => m.tipo === 'entrada')
      .reduce((acc, m) => acc + m.quantidadeCalculada, 0);

    const saidasAssados = movimentacoesAssados
      .filter(m => m.tipo === 'saida')
      .reduce((acc, m) => acc + m.quantidadeCalculada, 0);

    return {
      data: dataStr,
      congelados: {
        entradas: entradasCongelados,
        saidas: saidasCongelados,
        movimentacoes: movimentacoesCongelados
      },
      assados: {
        entradas: entradasAssados,
        saidas: saidasAssados,
        movimentacoes: movimentacoesAssados
      },
      totalMovimentacoes: movimentacoesDoDia.length
    };
  };

  const limparDados = async () => {
    try {
      await AsyncStorage.clear();
      inicializarProdutos();
      setMovimentacoes([]);
    } catch (error) {
      console.error('Erro ao limpar dados:', error);
    }
  };

  return {
    produtos,
    movimentacoes,
    dataAtual,
    setDataAtual,
    adicionarMovimentacao,
    obterProdutosPorTipo,
    obterRelatorioDiario,
    limparDados
  };
}