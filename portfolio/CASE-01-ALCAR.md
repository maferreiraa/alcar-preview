# Case 01 — Alçar Serviços Elétricos
**MFX Creativee · Portfólio de desenvolvimento white-label · Projeto conceitual**

**Status:** protótipo demonstrativo; não é uma entrega contratada pela empresa. Funcionalidades de notificações ainda em homologação.

**Prévia navegável:** https://maferreiraa.github.io/alcar-preview/

**Apresentação do case:** https://maferreiraa.github.io/alcar-preview/portfolio/alcar.html

## Em uma frase

Landing page responsiva com posicionamento premium para serviços elétricos de alto padrão, simulação interativa de iluminação, material técnico e arquitetura de captação de leads com notificações por WhatsApp e e-mail em testes separados.

## Contexto e desafio de comunicação

**Cenário do projeto:** empresa de serviços elétricos posicionada para atender imóveis residenciais de alto padrão, arquitetos, engenheiros e outros profissionais relacionados à obra em Uberlândia/MG e região.

**Desafio proposto:** apresentar um serviço técnico com linguagem visual sofisticada, tornar o contato comercial fácil e criar funcionalidades que ajudem a qualificar a conversa inicial com o visitante.

**Objetivo de design e desenvolvimento:** estruturar a experiência para equilibrar credibilidade técnica, clareza dos serviços, adaptação a telas pequenas e caminhos de conversão.

> **Importante:** esse é um desafio de projeto e uma proposta demonstrativa, não um diagnóstico validado pelo cliente nem um relato de resultados comerciais alcançados.

## Solução desenvolvida

### 1. Direção de arte e responsividade

- Estética premium escura: preto e grafite, azul usado pontualmente, menor excesso de brilho.
- Layout desktop fluido e mais largo, evitando margens laterais excessivas.
- Banner mobile com texto curto, legível e em HTML, com destaque para **“Instalações elétricas de alto padrão”**.
- Hierarquia de CTA adaptada ao celular, priorizando solicitação de orçamento.
- Tipografia, cartões e formulário adequados a diferentes larguras de tela.

### 2. Conteúdo e jornada

- Apresentação dos serviços e dos benefícios da execução técnica organizada.
- Comunicação direcionada a arquitetos, engenheiros e imóveis de alto padrão.
- Seção de perguntas frequentes e apresentação do profissional responsável.
- CTA de orçamento e caminhos complementares de contato.

### 3. Funcionalidade interativa

- Calculadora de fluxo luminoso ilustrativa, implementada em JavaScript.
- Entradas de ambiente, área, finalidade da iluminação e fluxo nominal por metro da fita LED.
- Cálculo no navegador com tratamento de valores inválidos.
- **Limitação declarada:** a equivalência de fita LED não substitui dimensionamento luminotécnico e requer validação por profissional habilitado.

### 4. Material técnico e automação

- Acesso a checklist técnico em PDF.
- Estrutura de captação por formulário pensada para integração com planilha.
- Protótipo separado em Google Apps Script para notificar um destinatário por WhatsApp e e-mail, com controle de status independente por canal.
- Teste básico de mensagem `hello_world` recebido no segundo WhatsApp de teste; mensagem de e-mail de teste recebida na caixa de entrada.
- Em teste isolado, o e-mail incluiu botão de abrir a conversa pelo WhatsApp, e o telefone de um lead fictício ficou clicável na coluna C da planilha.
- Teste manual de prevenção de duplicidade confirmado: a segunda execução do envio de e-mail não gerou nova notificação para a mesma linha marcada como enviada.
- **Não concluído:** modelo personalizado `alerta_novo_lead` ainda sujeito à aprovação da Meta, automação conjunta não homologada e formulário real não conectado à prévia pública.

### 5. Preparação para mecanismos de busca

- Título e descrição contextualizados por segmento e localidade.
- Hierarquia semântica de títulos.
- Metadados Open Graph e dados estruturados de organização e serviço.
- A prévia possui `noindex` para não competir com o site oficial. Não há alegação de ranking ou tráfego comprovado.

## Tecnologias e ferramentas

| Camada | Implementação |
| --- | --- |
| Estrutura e estilos | HTML5 e CSS3 responsivo |
| Interatividade | JavaScript sem framework |
| Hospedagem de demonstração | GitHub Pages |
| Captura e automação em testes | Google Sheets + Google Apps Script |
| Mensageria em testes | WhatsApp Cloud API (Meta) + MailApp |
| Conteúdo técnico | PDF do checklist |

## O que a agência pode observar no projeto

- Capacidade de transformar direcionamento visual em interface navegável.
- Adaptação de uma mesma landing page para desktop e mobile.
- Implementação de ferramentas interativas além de uma página estática.
- Preparação de integrações e documentação de testes.
- Separação entre ambiente de demonstração e recursos que exigem homologação.

**Escopo de serviços white-label ilustrado:** construção/refinamento de landing pages responsivas, componentes interativos, integrações com formulários e automações, revisão de conteúdo e entrega técnica documentada.

## Evidências e estado atual

| Item | Evidência disponível | Status |
| --- | --- | --- |
| Página demonstrativa | URL pública da prévia | Disponível |
| Visual responsivo | Avaliação visual em desktop e celular durante o desenvolvimento | Refinado; testes finais pendentes |
| Simulação matemática | Cinco cenários executados com código, incluindo entradas inválidas | Teste lógico passou |
| Checklist em PDF | Arquivo localizado no GitHub do projeto original | Arquivo existe; abertura em navegador a confirmar |
| E-mail de teste | Teste manual com dados fictícios | Recebido na caixa de entrada |
| E-mail com botão de WhatsApp | Teste manual no endereço de e-mail da autora | Funcionou |
| WhatsApp clicável na planilha | Teste manual com segundo número da autora | Funcionou |
| Prevenção de e-mail duplicado | Reexecução com status já preenchido | Não gerou novo e-mail |
| WhatsApp básico | Template `hello_world` da Meta | Recebido |
| Modelo com dados do lead | `alerta_novo_lead` | Em análise na última verificação |
| Formulário público → planilha → ambos os alertas | Integração ponta a ponta | **Ainda não comprovada** |
| Conversão, ROI, posicionamento | Sem campanha nem dados reais | **Não há métricas a declarar** |

## Observações para publicar no portfólio da MFX

1. Sempre identificar como **projeto conceitual / demonstrativo** até existir contratação ou autorização para apresentar como cliente.
2. Não atribuir resultados de vendas, taxa de conversão ou números de leads fictícios como reais.
3. Não anunciar automações como concluídas antes dos testes ponta a ponta.
4. Na prévia, ações de WhatsApp são simuladas para evitar mensagens indevidas ao responsável da Alçar.
5. Antes de oferecer funcionalidade técnica da calculadora em produção, buscar validação de profissional habilitado.
6. A versão final comercial deve ter formulário com registro confirmado, política de privacidade e canais de contato autorizados.

## Texto curto para card do portfólio

**Alçar Serviços Elétricos — Landing page premium (conceito)**

Experiência responsiva para um serviço técnico de alto padrão, com simulador ilustrativo de iluminação, checklist em PDF e protótipo separado de notificações de leads. Os testes de e-mail com botão de WhatsApp e telefone clicável na planilha passaram; a automação conjunta segue em homologação.

**Link:** https://maferreiraa.github.io/alcar-preview/
