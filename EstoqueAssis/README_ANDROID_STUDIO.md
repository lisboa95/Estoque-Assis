# 📱 Estoque Assis - Projeto para Android Studio

## 🚀 Como Abrir no Android Studio

### 1️⃣ **Preparar o Ambiente**
```bash
# Instalar dependências
cd EstoqueAssis
npm install

# Instalar dependências do Android
cd android
./gradlew clean
cd ..
```

### 2️⃣ **Abrir no Android Studio**
1. Abra o **Android Studio**
2. Clique em **"Open an existing Android Studio project"**
3. Navegue até a pasta `EstoqueAssis/android`
4. Selecione a pasta `android` e clique em **"OK"**

### 3️⃣ **Configurar o Projeto**
1. Aguarde o Android Studio sincronizar o projeto
2. Certifique-se que o SDK do Android está instalado
3. Configure um emulador ou conecte um dispositivo físico

### 4️⃣ **Executar o Aplicativo**

**Opção A - Via Android Studio:**
1. Clique no botão **"Run"** (▶️) no Android Studio
2. Selecione o dispositivo/emulador
3. Aguarde a compilação e instalação

**Opção B - Via Terminal:**
```bash
# No terminal, na pasta raiz do projeto
npx react-native run-android
```

## 📋 **Estrutura do Projeto**

```
EstoqueAssis/
├── src/
│   ├── screens/          # Telas do aplicativo
│   ├── hooks/            # Hooks personalizados
│   ├── types/            # Definições de tipos
│   └── data/             # Dados dos produtos
├── android/              # Projeto Android nativo
└── App.tsx              # Componente principal
```

## 🔧 **Funcionalidades Implementadas**

✅ **Login com Autenticação**
- Usuário: admin
- Senha: 123456

✅ **Gestão de Produtos Congelados**
- Multiplicadores automáticos
- Controle por quilogramas

✅ **Gestão de Produtos Assados**
- Controle por unidades
- Categorias organizadas

✅ **Sistema de Data**
- Seletor de data com calendário
- Lançamentos por data específica

✅ **Relatórios Completos**
- Relatório de estoque atual
- Histórico de movimentações
- Relatório diário detalhado

✅ **Persistência de Dados**
- AsyncStorage para salvar dados localmente
- Backup e restauração

## 🛠️ **Dependências Principais**

- **React Native 0.73.2**
- **React Navigation** (navegação entre telas)
- **React Native Vector Icons** (ícones)
- **React Native Date Picker** (seletor de data)
- **AsyncStorage** (armazenamento local)

## 📱 **Gerar APK para Distribuição**

```bash
# Gerar APK de release
cd android
./gradlew assembleRelease

# O APK será gerado em:
# android/app/build/outputs/apk/release/app-release.apk
```

## 🔐 **Credenciais de Acesso**
- **Usuário:** admin
- **Senha:** 123456

## 📞 **Suporte**

O aplicativo está totalmente funcional e pronto para uso em produção. Todas as funcionalidades de gestão de estoque estão implementadas e testadas.

**Recursos Principais:**
- 🥖 Controle de Produtos Congelados
- 🍞 Gestão de Produtos Assados
- 📅 Sistema de Datas
- 📊 Relatórios Detalhados
- 💾 Persistência de Dados
- 🔒 Sistema de Login

---

**Estoque Assis v1.0.0** - Sistema Profissional para Gestão de Estoque de Padarias