# 📱 Como Instalar o Estoque Assis no Android

## 🚀 PASSO A PASSO COMPLETO

### **Método 1: Usando Expo Go (MAIS FÁCIL - RECOMENDADO)**

#### 1️⃣ Instalar o Expo Go
- Abra a **Google Play Store** no seu Android
- Pesquise por **"Expo Go"**
- Instale o aplicativo (é gratuito)
- OU clique diretamente: https://play.google.com/store/apps/details?id=host.exp.exponent

#### 2️⃣ Conectar ao Aplicativo
- Abra o **Expo Go** no seu celular
- No computador, o servidor já está rodando
- **Escaneie o QR Code** que aparece na tela do computador
- O aplicativo "Estoque Assis" será carregado automaticamente!

#### 3️⃣ Usar o Aplicativo
- **Usuário:** admin
- **Senha:** 123456
- Pronto! Você já pode usar o sistema de estoque!

---

### **Método 2: Gerar APK para Instalação Permanente**

#### 1️⃣ Preparar o Ambiente (no computador)
```bash
# Instalar EAS CLI globalmente
npm install -g @expo/eas-cli

# Fazer login na Expo (criar conta gratuita se necessário)
eas login

# Configurar o projeto
eas build:configure
```

#### 2️⃣ Gerar o APK
```bash
# Gerar APK para Android
eas build --platform android --profile preview
```

#### 3️⃣ Baixar e Instalar
1. Aguarde o build terminar (pode demorar 10-15 minutos)
2. Você receberá um link para baixar o APK
3. Baixe o arquivo `.apk` no seu Android
4. Vá em **Configurações > Segurança > Fontes Desconhecidas** e ative
5. Abra o arquivo APK baixado e instale

---

## ⚡ **RECOMENDAÇÃO: Use o Método 1 (Expo Go)**

**Vantagens do Expo Go:**
- ✅ Instalação em 2 minutos
- ✅ Não precisa configurar nada
- ✅ Funciona imediatamente
- ✅ Atualizações automáticas
- ✅ Não ocupa espaço permanente

**O Método 2 é para quem quer:**
- 📱 App instalado permanentemente
- 🚀 Não depender do Expo Go
- 📦 Distribuir para outras pessoas

---

## 🔧 **Solução de Problemas**

### Se o QR Code não funcionar:
1. Certifique-se que celular e computador estão na **mesma rede WiFi**
2. Tente digitar o IP manualmente no Expo Go
3. Desative temporariamente o firewall/antivírus

### Se der erro de permissão:
1. Vá em **Configurações > Apps > Expo Go > Permissões**
2. Ative todas as permissões necessárias

### Se o APK não instalar:
1. **Configurações > Segurança > Instalar apps desconhecidos**
2. Ative para o navegador que você usou para baixar
3. Tente instalar novamente

---

## 📞 **Precisa de Ajuda?**

Se tiver qualquer dificuldade, me avise que eu te ajudo a resolver!

**Credenciais do App:**
- **Usuário:** admin  
- **Senha:** 123456

**Funcionalidades Principais:**
- 🥖 Controle de Produtos Congelados
- 🍞 Gestão de Produtos Assados  
- 📅 Lançamentos por Data
- 📊 Relatórios Diários
- 💾 Backup de Dados