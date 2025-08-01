# Estoque Assis - Sistema de Gestão de Estoque para Padarias

## 📱 Como Instalar no Smartphone

### Opção 1: Usando Expo Go (Recomendado para Teste)

1. **Instale o Expo Go no seu smartphone:**

   - Android: [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **Execute o aplicativo:**
   - No terminal do projeto, execute: `npm run dev`
   - Escaneie o QR Code que aparece no terminal com o Expo Go
   - O aplicativo será carregado no seu smartphone

### Opção 2: Build para Produção (APK/IPA)

Para criar um arquivo de instalação (.apk para Android ou .ipa para iOS):

1. **Instale o EAS CLI:**

   ```bash
   npm install -g @expo/eas-cli
   ```

2. **Configure o projeto:**

   ```bash
   eas login
   eas build:configure
   ```

3. **Gere o build:**

   ```bash
   # Para Android (APK)
   eas build --platform android --profile preview

   # Para iOS (TestFlight)
   eas build --platform ios --profile preview
   ```

## 🔐 Credenciais de Acesso

- **Usuário:** admin
- **Senha:** 123456

## 📋 Funcionalidades

### ❄️ Estoque Congelados

- Controle de pães com multiplicadores automáticos
- Salgados congelados por unidade
- Produtos especiais com multiplicadores personalizados

### 🍞 Estoque Assados

- Pães e lanches por unidade
- Panetones, biscoitos e bolos
- Controle individual de cada produto

### 📊 Relatórios

- Relatório de estoque atual
- Histórico de movimentações
- Relatório diário por data selecionada

### ⚙️ Configurações

- Exportar/importar dados
- Limpar dados do sistema
- Informações do aplicativo

## 🗓️ Controle de Data

- Seletor de data com calendário interativo
- Lançamentos por data específica
- Relatórios diários automáticos

## 📱 Compatibilidade

- ✅ Android 6.0+
- ✅ iOS 11.0+
- ✅ Interface responsiva
- ✅ Funciona offline

## 🚀 Tecnologias Utilizadas

- React Native
- Expo SDK 53
- TypeScript
- Expo Router
- Lucide React Native (ícones)

## 📞 Suporte

Para dúvidas ou problemas, entre em contato através do sistema de configurações do aplicativo.

---

**Estoque Assis v1.0.0** - Sistema profissional para gestão de estoque de padarias
