export interface Produto {
  id: string;
  nome: string;
  categoria: string;
  multiplicador: number;
  estoque: number;
  tipo: 'congelado' | 'assado';
}

export interface Movimentacao {
  id: string;
  produtoId: string;
  produtoNome: string;
  tipo: 'entrada' | 'saida';
  quantidade: number;
  quantidadeCalculada: number;
  data: string;
  observacao?: string;
}

export interface CategoriaCongelados {
  nome: string;
  produtos: Omit<Produto, 'id' | 'estoque' | 'tipo'>[];
}

export interface CategoriaAssados {
  nome: string;
  produtos: Omit<Produto, 'id' | 'estoque' | 'tipo'>[];
}