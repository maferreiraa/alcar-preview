# Login próprio da Luísa — ativação segura do Sveltia CMS Additions

**Status: documentação de preparação. O acesso com usuário e senha ainda NÃO foi ativado.**
Não armazenar senha de uma pessoa, ADMIN_SECRET ou token GitHub no HTML, CSS, JavaScript ou no repositório.

## Problema atual

A prévia `/portfolio/luisa/admin/` usa o backend `github` do Sveltia CMS sem um servidor OAuth configurado. Isso exige acesso do GitHub (conta pessoal/PAT ou OAuth configurado); portanto não resolve o objetivo de login independente para a Luísa. A falha específica do popup precisa ser diagnosticada no navegador, mas não se deve contorná-la compartilhando credenciais GitHub.

## Solução confirmada na documentação oficial

**Sveltia CMS Additions**, um serviço com autenticação própria (usuário/senha) e papéis `admin`, `editor`, `viewer`; pode ser hospedado em Cloudflare Workers e publicar no GitHub através de GitHub App instalada com escopo de repositório. Uma conta GitHub da Luísa não é necessária.

Documentação oficial:
- https://sveltiacms.app/docs/additions/setup
- https://sveltiacms.app/docs/additions/users
- https://sveltiacms.app/docs/additions
- https://sveltiacms.app/docs/backends/github

## Etapas necessárias na conta da responsável (não executadas)

1. Crie ou conecte uma conta Cloudflare. Entre em https://sveltiacms.app/docs/additions/setup e use **Deploy to Cloudflare**, conforme as instruções atuais do serviço.
2. Configure **ADMIN_SECRET** com um valor aleatório de pelo menos 32 caracteres diretamente nas variáveis secretas da Cloudflare. Guarde num gerenciador de senhas e não o compartilhe por chat nem GitHub. Esse segredo é do serviço, **não é a senha da Luísa**.
3. Ative a URL de produção do Worker em Cloudflare **Workers & Pages > [Worker] > Domains**. Anote a URL exata (formato `https://...workers.dev`).
4. No arquivo `portfolio/luisa/admin/config.yml` acrescente ao bloco atual `backend`:
   ```yaml
   backend:
     name: github
     repo: maferreiraa/alcar-preview
     branch: main
     auth_type: additions
     base_url: https://SEU-WORKER.workers.dev
   ```
   **Não aplicar a configuração antes de ter a URL real do Worker.** O CMS não funcionará com uma URL fictícia.
5. Abra `https://maferreiraa.github.io/alcar-preview/portfolio/luisa/admin/` e use **Use Admin Secret**. O assistente cria o primeiro **admin** e depois a GitHub App. Instale somente no repositório escolhido, seguindo a documentação oficial.
6. Dentro do painel, entre em **Administration > Users > Add User**. Crie:
   - **Username**: `luisa`
   - **Role**: `Editor` (pode criar, editar, publicar e excluir matérias e imóveis)
   - **GitHub username**: vazio, para login com senha próprio.
   - E-mail: opcional, conforme documentação.
   O sistema fornece uma senha temporária; a editora define uma senha própria no primeiro login.
7. Teste com um conteúdo **fictício**: login da Luísa; criação de imóvel; edição; ocultação; upload de foto; publicação; URL pública; remoção. Faça backup do JSON antes do teste.

## Alertas de segurança e implantação comercial

- **A senha sugerida na conversa não deve ser utilizada.** O Additions exige no mínimo 12 caracteres para uma nova senha; prefira senha única e aleatória escolhida no próprio serviço.
- Este repositório `alcar-preview` contém **outros cases da MFX**, e a autorização de edição do GitHub App é **por repositório**, não apenas pela pasta `portfolio/luisa`. Em projeto de cliente real, **migrar a Luísa para repositório exclusivo** antes de liberar acesso, ou você permitiria alterações potencialmente fora do escopo da cliente.
- Configure 2FA nas contas Cloudflare/GitHub, restrição de domínios, proteção de branch e mínimo privilégio; mantenha segredos fora do repositório.
- Configurar um nome de usuário visível no formulário **não equivale** a autenticação. Não implementar uma conferência de senha em JavaScript.
- A integração de leads (Google Sheets/Meta WhatsApp) permanece **separada e desativada**, sem impacto desta etapa.

## Resultado esperado

Após a Cloudflare e a GitHub App estarem configuradas, o painel continuará em `/portfolio/luisa/admin/`. A editora acessará com `luisa` e senha própria. A criação/edição de imóveis e matérias alterará os arquivos JSON via GitHub App e disparará o deploy usual do GitHub Pages.

A existência do arquivo de orientação **não significa que o login já funcione**.
