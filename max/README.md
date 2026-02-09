# MAXFIT - Aplicação de Exercício Físico

Aplicação web completa para acompanhamento de exercícios físicos, treinos e progresso fitness.

## Funcionalidades

### 🔐 Autenticação
- Sistema de login e registro
- Armazenamento seguro de dados no localStorage
- Validação de dados pessoais

### 📊 Dashboard
- Visão geral das estatísticas pessoais
- IMC (Índice de Massa Corporal)
- Total de treinos realizados
- Calorias queimadas

### 💪 Biblioteca de Exercícios
- 27 exercícios catalogados
- Categorias: Peito, Costas, Pernas, Ombros, Braços, Abdómen, Cardio
- Informação de calorias por exercício
- Filtro por categoria

### 📋 Planos de Treino
- 4 planos pré-definidos:
  - Iniciante - Corpo Completo
  - Intermediário - Upper/Lower
  - Avançado - Push/Pull/Legs
  - Perda de Peso - Cardio + Força
- Possibilidade de aplicar planos diretamente

### 🏋️ Gestão de Treinos
- Criar treinos personalizados
- Adicionar múltiplos exercícios
- Definir séries e repetições
- Registar data e duração
- Cálculo automático de calorias
- Histórico completo de treinos
- Excluir treinos

### 📈 Histórico e Progresso
- Resumo mensal (treinos, calorias, tempo)
- Gráfico de progresso das últimas sessões
- Visualização de todos os treinos realizados

### 🧮 Calculadoras Fitness
- **IMC**: Cálculo e classificação
- **Calorias Diárias**: 
  - Manutenção
  - Perda de peso (-500 kcal)
  - Ganho de peso (+500 kcal)
- **Peso Ideal**: Faixa saudável baseada na altura
- **TMB**: Taxa Metabólica Basal

### 👤 Perfil
- Dados pessoais (nome, email, idade, sexo)
- Dados físicos (peso, altura, nível de atividade)
- Atualização de informações
- Definição de objetivos (perder/manter/ganhar peso)
- Meta de peso

## Como Usar

1. Abra o arquivo `index.html` no navegador
2. Crie uma conta com seus dados pessoais
3. Faça login com email e senha
4. Explore as funcionalidades:
   - Veja seus dados no Dashboard
   - Navegue pela biblioteca de exercícios
   - Escolha um plano de treino ou crie o seu
   - Registre seus treinos
   - Acompanhe seu progresso no histórico
   - Use as calculadoras para planejar sua dieta
   - Atualize seu perfil conforme evolui

## Tecnologias

- **HTML5**: Estrutura da aplicação
- **CSS3**: Design moderno com gradientes e animações
- **JavaScript**: Lógica da aplicação
- **localStorage**: Armazenamento de dados

## Estrutura de Arquivos

```
new-project/
├── index.html      # Estrutura HTML da aplicação
├── styles.css      # Estilos e design
├── app.js          # Lógica e funcionalidades
└── README.md       # Documentação
```

## Características Técnicas

- Design responsivo (mobile-friendly)
- Interface intuitiva e moderna
- Animações suaves
- Armazenamento local persistente
- Cálculos fitness precisos (fórmulas de Harris-Benedict)
- Sistema de navegação por páginas

## Fórmulas Utilizadas

### IMC (Índice de Massa Corporal)
```
IMC = peso (kg) / altura² (m)
```

### TMB (Taxa Metabólica Basal)
**Homens:**
```
TMB = 88.362 + (13.397 × peso) + (4.799 × altura) - (5.677 × idade)
```

**Mulheres:**
```
TMB = 447.593 + (9.247 × peso) + (3.098 × altura) - (4.330 × idade)
```

### Calorias Diárias
```
Calorias = TMB × Fator de Atividade
```

Fatores de Atividade:
- Sedentário: 1.2
- Levemente Ativo: 1.375
- Moderadamente Ativo: 1.55
- Muito Ativo: 1.725
- Extremamente Ativo: 1.9

## Dados de Exemplo

Para testar a aplicação, crie uma conta com dados fictícios:
- Nome: João Silva
- Email: joao@exemplo.com
- Senha: 123456
- Idade: 25
- Peso: 75
- Altura: 175
- Sexo: Masculino
- Nível: Moderadamente Ativo

## Suporte

A aplicação funciona em todos os navegadores modernos (Chrome, Firefox, Safari, Edge).

## Autor

Desenvolvido para acompanhamento fitness completo.

---

**Nota**: Os dados são armazenados localmente no navegador. Não há sincronização com servidores externos.
