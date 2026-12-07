<!-- source-sha256: 66eae1098439c5fa3e4eb4fae24c1d3c72f6d059d5704e0c77a5b0fd94239985 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenHub

Todos os apps aGolden em um só lugar, no Windows, Linux e Android: o que está instalado neste dispositivo, qual versão, a versão mais recente e um clique para instalar, abrir, atualizar ou desinstalar qualquer um deles.

Gratuito e de código aberto. Os downloads são construídos a partir do código neste repositório pelo GitHub, e você pode verificar isso por conta própria (veja [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Todos exceto o English foram traduzidos com um modelo de IA local e então verificados: algumas linhas podem permanecer em English ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo quando disponível, em English caso contrário. **Configurações → Idioma** permite alterá-lo a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está dentro do app (`ui/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-apps-dark.png"><img src="docs/screenshots/hub-apps-dark.png" width="420" alt="Your apps"></a><br><b>Seus aplicativos</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-apps-light.png"><img src="docs/screenshots/hub-apps-light.png" width="420" alt="Light theme"></a><br><b>Tema claro</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-settings-dark.png"><img src="docs/screenshots/hub-settings-dark.png" width="420" alt="Settings"></a><br><b>Configurações</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-phone-amoled.png"><img src="docs/screenshots/hub-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>No Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-tiles-dark.png"><img src="docs/screenshots/hub-tiles-dark.png" width="420" alt="Tiles view (gold and grey Admin marks)"></a><br><b>Visualização em blocos (marcas de Administrador em dourado e cinza)</b></td></tr>
</table>

<sub>As capturas de tela são a própria interface do aplicativo criada a partir deste código (o pequeno rótulo *Web* / *Android* ao lado do nome indica o modo de visualização em que foram tiradas). Os aplicativos, versões e caminhos mostrados são fictícios (`C:\Users\You\…`).</sub>

## Primeira inicialização

Na primeira vez que você abrir o app (e uma vez após uma atualização), uma breve **Configuração inicial** percorre cada configuração, uma tela por vez. Nada muda a menos que você altere; **Pular a configuração inicial** deixa tudo como está, e Configurações → Configuração inicial → **Executar a configuração inicial novamente** a exibe novamente. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## O que ele faz

- **Todos os apps aGolden em uma lista:** [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public), [aGoldenSpecs](https://github.com/SirGoldenTaco/agoldenspecs-public), [aGoldenNoise](https://github.com/SirGoldenTaco/agoldennoise-public) e [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), além de [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app), [aGoldenFinder](https://github.com/SirGoldenTaco/agoldenfinder-public), [aGoldenReaction](https://github.com/SirGoldenTaco/agoldenreaction-public), [aGoldenEditor](https://github.com/SirGoldenTaco/agoldeneditor-public), [aGoldenConverter](https://github.com/SirGoldenTaco/agoldenconverter-public), [aGoldenGIF](https://github.com/SirGoldenTaco/agoldengif-public), [aGoldenCapture](https://github.com/SirGoldenTaco/agoldencapture-public) e [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) no Windows e Linux, com a versão que você tem e a mais recente.
- **Um clique:** Instalar, Abrir, Atualizar, Desinstalar e um link para a página do GitHub de cada app. No Windows e Linux, **Abrir pasta** e **Arquivos** em um cartão de app instalado abrem a pasta onde ele está instalado e sua pasta de arquivos.
- **Pesquisa e visualizações:** uma caixa de pesquisa (nomes e descrições; **Esc** limpa) e quatro visualizações: **Cartões**, **Grade**, **Lista** e **Blocos** (também em Configurações → Exibição; mantidas neste dispositivo). Em **Blocos**, um clique abre os detalhes do app como um pop-up (**✕**, **Esc** ou um clique fora fecha).
- **Primeira inicialização:** até que o aGoldenHub tenha perguntado ao GitHub uma vez, uma linha diz *Pressione Verificar atualizações para ver o que você pode instalar* (Android: *Arraste para baixo…*). Nada é perguntado por si só.
- **Os blocos no topo** (um clique abre um app instalado): os apps em execução primeiro (contorno dourado), depois os mais usados recentemente, depois o restante; um app que você abre se move logo após os em execução de uma vez. "Mais usados recentemente" é apenas o que este computador já mostra: a data em que cada app salvou onde sua janela estava (seu próprio `window.json` / `tray.json`, apenas lido), os apps abertos do aGoldenHub desde que ele iniciou (mantidos na memória, não salvos) e, apenas com *Ordenar meus apps por quanto eu os uso* ativado, os apps abertos de aqui antes e o app cuja janela estava por último na frente.
- **Abrindo um app:** seu bloco ou botão pulsa dourado e diz **aGoldenX está abrindo!** até que esteja em execução (um app que já estava em execução é trazido para a frente e diz **aGoldenX está aberto**). Não em execução 15 segundos depois, ou Não no prompt de administrador do Windows: ele diz isso (*não iniciou*, *Cancelado no prompt do Windows*). Apenas este PC é perguntado quais programas executar; nada vai online.
- **Verificar atualizações:** verifica todos os apps de uma vez (Windows: o botão no topo; Android: arraste para baixo) e mostra o que encontrou, com **Atualizar tudo** e **Mais tarde**. Nada é baixado até que você pressione **Atualizar tudo** ou o próprio **Atualizar** de um app, a menos que você ative *Instalar imediatamente quando eu pressionar Verificar atualizações* (Configurações → Atualizações, desativado).
- **A tela de atualização:** enquanto os apps atualizam, uma linha do tempo mostra o que foi verificado e cada app enquanto ele baixa e instala, com **Parar após este**, **Tentar novamente** em um app que não atualizou e **Voltar para os apps**. *Fechar a tela de atualização sozinha* (Configurações → Atualizações, desativado) a fecha após os segundos que você definir, apenas quando tudo der certo.
- **Um app que não fecha** (um em execução como administrador, ou um que se reinicia sozinho) ainda pode ser atualizado, desinstalado, parado ou forçado a fechar: o Hub primeiro pede para ele sair por meio de um pequeno arquivo de nota (`quit.txt`) em sua própria pasta `Configurações`, então o encerra e, somente se isso falhar, pede ao Windows direitos de administrador para encerrá-lo (um prompt do Windows; **Não** o deixa em execução). Um app que estava aberto antes de sua atualização é aberto novamente depois.
- **Cada download é verificado:** seu SHA-256 deve corresponder ao que o GitHub lista para aquela versão, ou ele não é instalado.
- **Onde os apps vão (Windows):** **Instalar** pergunta onde primeiro (Windows; no Linux os apps vão para `~/Applications`, cada um mantendo suas configurações e arquivos em `~/aGolden/<app>`): por padrão, a pasta da sua própria conta do Windows, `C:\Users\<você>\aGolden\<app>` (o .exe do app lá, suas `Configurações` e `Arquivos` ao lado), ou **Escolher outra pasta…**, com uma caixa não marcada *Colocar um atalho na minha área de trabalho* (sua última escolha é lembrada). Apenas sua conta pode abrir `C:\Users\<você>\aGolden` (como o resto da sua pasta de usuário), então cada conta em um PC compartilhado tem a sua própria. **Configurações → Instalar novos apps em** escolhe a pasta padrão. Uma pasta que você escolher mantém suas próprias permissões: uma criada diretamente em uma unidade (`C:\`, `D:\`) pode ser aberta por todas as contas no PC, então se o aGoldenHub encontrar uma nova e vazia lá, ele a abre apenas para sua conta (com o próprio `icacls.exe` do Windows). Uma pasta existente que você escolher que outras contas possam abrir deixará seus apps e seus arquivos abertos para elas também. Apps já instalados em outro lugar (por exemplo, `%LOCALAPPDATA%\Programs`, de versões anteriores) permanecem e são atualizados lá.
- **Mover para sua própria pasta:** um app cujo .exe está em outro lugar mostra **Mover para sua própria pasta**: apenas quando você pressioná-lo (e disser sim em um pop-up que mostra **De** e **Para**), seu .exe vai para `C:\Users\<você>\aGolden\<app>`, seus atalhos e "iniciar com o Windows" seguem, e sua pasta antiga vai se estiver vazia. O aGoldenHub pode fazer o mesmo por si só (ele então reinicia da nova pasta). Nenhum .exe se move sem esse sim.
- **Sem janela de comando para outros apps:** instalando ou atualizando outro app, o aGoldenHub copia o novo .exe sozinho (nada mais é iniciado). Apenas atualizar o próprio aGoldenHub mostra uma pequena janela de comando por alguns segundos (o próprio prompt de comando do Windows coloca o novo aGoldenHub.exe no lugar depois que ele fecha, então o abre novamente); seu pop-up diz isso primeiro.
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)** é um .exe no Windows, como os outros.
- **No Linux:** apps vão para `~/Applications` (sua própria pasta, sem direitos de administrador). Opcional (desativado): *Adicionar apps ao menu de apps* (um pequeno arquivo `.desktop` por app em `~/.local/share/applications`).
- **Notificações de atualização (opcional):** desativadas até que você ative *Me avisar sobre atualizações*; verificadas algumas vezes ao dia, no Windows da bandeja.
- **✨ O que há de novo (opcional):** com sua própria chave de API Claude: o que mudou em uma atualização, em palavras simples.
- **A IA permanece fora da vista até que você queira:** Configurações → **Mostrar recursos de IA** começa desativado: até que você o ative, nada sobre IA aparece em qualquer lugar no app, todas as configurações de IA estão desativadas e nada é enviado para uma IA.
- **Ordenar meus apps por quanto eu os uso (opcional, desativado):** anota qual app está na frente enquanto o aGoldenHub está em execução e quais apps você abre daqui, apenas neste PC, para colocar os que você mais usa primeiro (veja *O que ele toca*). **Desativado: nada é anotado**, e o que foi anotado antes é esquecido; a lista permanece alfabética e os blocos no topo funcionam como descrito acima.
- **Executar como administrador (opcional, Windows, desativado, por app):** apenas nos apps que ganham algo com isso; os outros dizem **Nada ganho com administrador!** em vez disso. Ativá-lo primeiro abre o pop-up do próprio aGoldenHub: **Como administrador, <app> pode também:** com a lista daquele app, então o que isso significa (acesso total ao PC, o Windows pergunta toda vez). Apenas **Ativar** o ativa (**Cancelar**, **✕** e **Esc** o deixam desativado). Então o aGoldenHub abre aquele app por meio de seu próprio helper com o prompt *Executar como administrador* do Windows, toda vez; **Não** o deixa fechado. Apenas quando aberto do aGoldenHub. Desinstalar um app o limpa e uma nova instalação começa sem ele. Ative apenas para um app que realmente precise. Na visualização de blocos, um app definido para abrir como administrador mostra uma marca dourada **Admin**; um app instalado que poderia, mas não está definido para, mostra a mesma marca em cinza.

  | App | Como administrador, também pode |
|---|---|
| [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) | Leitura rápida de discos (tabela de arquivos de uma unidade NTFS inteira, para Espaço e Localizar); limpeza de arquivos temporários do Windows, downloads do Windows Update, o cache de Otimização de Entrega, o despejo completo da memória, restos do instalador do driver NVIDIA e logs de configuração antigos do Windows; leitura de pastas que apenas administradores podem abrir |
| [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) | Ligar ou desligar despejos de falhas para um jogo, verificar a saúde do disco e corrigir problemas da placa de rede, sem que o Windows pergunte a cada vez |
| Todos os outros apps | Nada a ganhar sendo executado como administrador! |

- **Root no Android (opcional, desativado):** *Instalar sem perguntar* instala sem a solicitação do Android; *Atualizar meus apps automaticamente* mantém seus aplicativos atualizados em segundo plano. Além de *Instalar agora* (para verificações que você inicia), é a única maneira que as atualizações são instaladas sozinhas.
- **Atalhos do Menu Iniciar (opcional, desativado, Windows):** *Adicionar um atalho do Menu Iniciar ao instalar um app*. Desativado: abra seus apps a partir do Hub com **Abrir**.
- **Desinstalação completa:** remove o .exe do app, suas `Configurações` e programas auxiliares (`bin`), seus atalhos no Menu Iniciar e na área de trabalho e sua entrada para "iniciar com o Windows". Seus **Arquivos** salvos permanecem, a menos que você marque *Também excluir meus arquivos salvos (N arquivos, X MB)* (desmarcado, exibido apenas quando houver arquivos salvos); arquivos que ele salvou em uma pasta que você escolheu sempre permanecem. ⚠️ A desinstalação não pode ser desfeita: ela exclui o que o app mantém em suas configurações, por exemplo, rascunhos e Meus memes do [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), os temporizadores e alarmes do [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public) ou as digitalizações salvas do [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public).
- **Sua aparência:** Temas claro, escuro e AMOLED, tamanho do texto; minimizar / fechar para a bandeja do sistema e *Iniciar com o Windows* (Linux: *Iniciar quando eu fizer login*), tudo desativado. No Linux, o ícone da bandeja precisa de suporte ao AppIndicator (no GNOME, uma extensão).

**Tudo começa desligado.** Todas as opções em Configurações estão desativadas na primeira vez que você abre o app, e ele não se conecta à internet até que você pressione algo. O tema segue a configuração clara/escura do seu dispositivo até que você escolha um.

## Baixar e executar

### Windows 10 / 11 (64-bit)
1. Baixe **`aGoldenHub.exe`** da [última versão](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Execute-o. Não há necessidade de instalação.
3. O arquivo não é assinado digitalmente (isso custa dinheiro anualmente), então o Windows pode exibir *"O Windows protegeu seu computador"*: clique em **Mais informações → Executar de qualquer forma**. Para ter certeza de que o arquivo foi realmente construído a partir deste código, veja [Verificando por conta própria](#checking-it-yourself).

### Linux (64-bit)
1. Baixe **`aGoldenHub.AppImage`** da [última versão](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Torne-o executável: clique com o botão direito → Propriedades → *Permitir executar o arquivo como programa*, ou `chmod +x aGoldenHub.AppImage`.
3. Abra-o. Nada para instalar, sem necessidade de direitos de administrador. Mantenha-o em qualquer lugar, por exemplo em `~/Applications` junto com os aplicativos que ele instala. Se não abrir, inicie-o a partir do terminal para ver o motivo; alguns sistemas precisam do FUSE 2 para AppImages (Ubuntu 24.04 ou mais recente: `sudo apt install libfuse2t64`).

### Android 10 ou mais recente
1. Baixe o **`aGoldenHub.apk`** da [última versão](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) no seu telefone.
2. Abra-o e permita que seu navegador instale aplicativos quando o Android solicitar.
3. Instale. As atualizações vêm apenas deste repositório.

O .exe e o AppImage são executados de qualquer pasta que você os coloque, e você pode movê-los a qualquer momento: o que o aplicativo mantém está em
sua própria pasta (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dele.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda fica em uma pasta da sua conta Windows, `C:\Users\<you>\aGolden\aGoldenHub`:
  `Settings` (sua lista, configurações, log de atualizações, o que o GitHub respondeu pela última vez para cada app (versão mais recente, links de download), o tempo que o limite de hora em hora do GitHub termina se for atingido, os apps que você definiu para *Executar como administrador*, suas escolhas de pasta de instalação e atalho na área de trabalho, sua chave Claude se você adicionar uma, e dados de uso apenas com a ordenação de uso ativada) e, se o app precisar de um programa auxiliar, `bin` (verificado com seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Somente sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenHub`.
- **Android:** configurações e chaves permanecem dentro do app.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenHub` (Linux `~/.config/aGoldenHub`);
  a pasta antiga é removida somente após a cópia ser verificada. Uma pasta de arquivos que uma versão anterior usava e que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves (sua chave Claude API) são mantidas criptografadas:** no Windows com a própria proteção do Windows para sua conta (DPAPI), no Linux no
  keyring do sistema (sem um keyring: apenas enquanto o app está em execução, então você a insere novamente na próxima vez), no Android no Android Keystore.
  Uma chave de uma versão anterior mantida em texto simples é criptografada na primeira vez que é lida.

## O que ele afeta no seu PC

### Windows
| | |
|---|---|
| **Lê** | Somente se *Ordenar meus apps por quanto eu os uso* estiver ativado: o nome do programa na frente, a cada 30 s (apenas o tempo nos apps aGolden é contado). A lista de programas em execução (para mostrar quais apps aGolden estão abertos). Área de Trabalho, Downloads e Documentos, um nível de pasta de profundidade, procurando apenas os nomes `.exe` dos apps aGolden. A versão carimbada nesses arquivos `.exe`. A data (apenas a data) de cada `window.json` / `tray.json` do próprio app aGolden, para a ordem dos tiles. |
| **Escreve** | Um pequeno arquivo de nota na própria pasta `Settings` de outro app aGolden, somente quando você age sobre esse app: `quit.txt` (pede para ele fechar, para uma atualização, desinstalação, Parar ou Forçar o fechamento) ou `raise.txt` (pede a um app que já está aberto para vir para a frente). O app exclui a nota quando a lê; o Hub exclui uma que não foi lida. `C:\Users\<you>\aGolden\aGoldenHub\Settings` (sua lista, configurações, os apps que você define para *Executar como administrador*, sua chave Claude se você adicionar uma, criptografada e, **somente com a ordenação por uso ativada**, quais apps você abriu daqui e minutos por dia em cada app aGolden por 60 dias; com ela desativada, nada sobre o uso é mantido e o que uma versão anterior manteve é excluído). Os apps que ele instala vão para `C:\Users\<you>\aGolden\<App>` (ou a pasta em *Instalar novos apps em*); atalhos em *Menu Iniciar → aGolden* somente se você ativar isso. |
| **Alterações no Windows** | Somente se você ativar *Iniciar com o Windows*: uma entrada na sua lista de inicialização de usuário. Desinstalar um app remove a entrada de inicialização e o atalho desse app. Somente se você escolher uma pasta nova e vazia diretamente em uma unidade em *Instalar novos apps em*: suas permissões são definidas apenas para sua conta (`icacls.exe`). |
| **Programas que ele inicia** | Os apps que você abre. Seu próprio helper `aghelper.exe` (lista programas em execução, fecha um app e, somente com *Executar como administrador* ativado para esse app, o abre através do prompt *Executar como administrador* do Windows). `icacls.exe` (apenas para uma pasta nova em uma unidade, como acima). O próprio `taskkill.exe` do Windows através do PowerShell's *Executar como administrador*, somente quando um app que você atualiza, desinstala, para ou força o fechamento não pôde ser fechado de outra forma (veja abaixo). |
| **Direitos de administrador** | O aGoldenHub em si nunca é executado como administrador. O prompt do Windows aparece apenas em dois casos: *Executar como administrador* (desativado, por app) o abre através dele, toda vez; e quando um app que você atualiza, desinstala, para ou força o fechamento não pôde ser fechado por sua nota ou por encerrá-lo, o Hub pede uma vez para encerrá-lo (**Não** o deixa rodando e diz isso). |

### Linux
| | |
|---|---|
| **Lê** | Apenas se *Ordenar meus aplicativos por frequência de uso* estiver ativado: o nome do programa na frente, a cada 30 s. A lista de programas em execução (para mostrar quais aplicativos aGolden estão abertos). `~/Applications`, Área de Trabalho, Downloads e Documentos, um nível de pasta de profundidade, procurando apenas pelos nomes `.AppImage` dos aplicativos aGolden. |
| **Escreve** | `~/aGolden/aGoldenHub/Settings` (sua lista, configurações, sua chave Claude se você adicionar uma, criptografada e, apenas com a ordenação por uso ativada, minutos por dia em cada aplicativo aGolden por 60 dias). Os aplicativos que ele instala vão para `~/Applications`; entradas de menu de aplicativos em `~/.local/share/applications` apenas se você ativar isso. |
| **Alterações no seu sistema** | Apenas se você ativar *Iniciar quando eu fizer login*: um arquivo em `~/.config/autostart`, removido quando você desativar. |
| **Direitos de administrador** | Nunca solicitado. |

### Android
| | |
|---|---|
| **Lê** | Quais apps aGolden estão instalados. Por quanto tempo cada um foi usado, somente se você conceder *Acesso ao uso* nas configurações do Android. |
| **Escreve** | Seu próprio armazenamento privado e o `.apk` baixado durante a instalação. |
| **Permissões** | Internet; instalar e desinstalar apps (o Android pergunta cada vez); notificações (perguntado apenas quando você ativa *Me avisar sobre atualizações*); executar na inicialização e tarefas em segundo plano (apenas para notificações ou root *Atualizar automaticamente*); Acesso ao uso (somente se você conceder). Ele só pode ver os 4 apps públicos aGolden. |
| **Root (opcional)** | Somente se você permitir em seu gerenciador root: instala atualizações com `pm install` para que o Android não pergunte cada vez. |

## O que ele envia pela internet

**Por si só:** nada. Ele só verifica quando você pressiona *Verificar atualizações* (Windows e Linux) ou puxa para baixo (Android), ou algumas vezes por dia se você ativar *Me avisar sobre atualizações*. Nada é instalado sozinho, exceto: logo após uma verificação que você iniciou, se *Instalar imediatamente quando eu pressionar Verificar atualizações* estiver ativado; e no Android com root e *Atualizar meus aplicativos automaticamente* ativado.

- **No Windows,** o corretor ortográfico integrado está desativado, então nenhum dicionário de ortografia é baixado quando o aplicativo é aberto.

Tudo o mais acontece apenas quando você usa o recurso:

- **Verificações de atualização:** no Windows e Linux, ele lê a versão mais recente de cada aplicativo da página de lançamento desse aplicativo no `github.com` (o endereço de "lançamento mais recente") e pergunta ao `api.github.com` apenas para um aplicativo cuja versão foi alterada, o link do arquivo, o tamanho e o SHA-256. No Android, ele pergunta ao `api.github.com` cada vez. Os aplicativos são os repositórios públicos aGolden (os repositórios `agolden…-public` e `agoldendiagnose-app` no Windows). Sem conta, sem token. O GitHub limita as solicitações feitas sem uma conta (60 por hora por endereço de rede); quando esse limite é atingido, o Hub informa, com o tempo para tentar novamente.
- **Instalar / Atualizar / Atualizar tudo:** baixa o `.exe`, `.AppImage` ou `.apk` desse aplicativo de seu lançamento no GitHub (o link de download do próprio lançamento no `github.com`, ou o que o `api.github.com` fornece; o GitHub então envia o arquivo de seu host de arquivos, um endereço `githubusercontent.com`), apenas quando você pressiona (ou logo após uma verificação que você iniciou, se *Instalar imediatamente* estiver ativado). Seu SHA-256 é verificado em relação ao do GitHub antes de ser usado.
- **✨ Novidades (opcional):** obtém a lista de alterações (mensagens de commit) entre sua versão e a mais recente do GitHub e a envia para `api.anthropic.com` com sua própria chave de API Claude.

- **O cartão e a barra aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros aplicativos públicos aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra aGoldenHub na parte inferior do aplicativo** (desativado por padrão) adiciona uma barra que percorre eles. Ambos são
  links simples: nada é carregado ou enviado até que você clique em um.

Esta é a lista completa de endereços no código. Não há conta, anúncios, análises ou servidor de registro. Uma chave de API Claude, se você adicionar uma, permanece em seu dispositivo e vai apenas para `api.anthropic.com` (cada resposta custa alguns centavos em sua própria conta Claude Console).

## Pop-ups e janelas de comando

Toda pergunta e mensagem é uma pop-up própria do app, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e uma pop-up interna avisa antes, explicando o que faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar agora ao pressionar Verificar atualizações**: o prompt de comando do Windows espera o app fechar, coloca a nova versão no lugar do .exe antigo, abre o app novamente e fecha a si mesmo), e para **Restaurar o app** / **Desinstalar** na Zona de Perigo (ele finaliza o trabalho assim que o app fechar).

**Forçar fechamento** (oferecido ao abrir uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver rodando como administrador e o Windows se recusar a fechá-la, uma pop-up informa isso e pergunta primeiro. Somente após **Sim** o app inicia o Windows PowerShell uma vez, sem janela, para pedir ao Windows direitos de administrador (o Windows exibe sua própria pergunta) e fechar essa cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair…?** (exibida quando **Perguntar antes de sair** está ativada) tem uma caixa **Não perguntar novamente**: marcar essa caixa e pressionar **Sair** desativa **Perguntar antes de sair**, e as Configurações a reativam. Nenhuma outra pop-up tem essa caixa; a Zona de Perigo e qualquer coisa que mova ou exclua arquivos perguntam a cada vez.

## Verificando por si mesmo

- **O código:** tudo que o app executa está neste repositório (`desktop/` e `ui/` para Windows e Linux, `android/` para Android).
- **Construído pelo GitHub:** cada lançamento é feito pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas máquinas do próprio GitHub; nada é enviado manualmente. Cada lançamento nomeia o commit e vincula à construção exata.
- **Atestações assinadas:** o GitHub assina um registro de qual construção gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenHub.exe -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.apk -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.AppImage -R SirGoldenTaco/agoldenhub-public
  ```

- **SHA-256 e VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula a sua análise no VirusTotal (cerca de 70 mecanismos antivírus).
- **Alertas de antivírus:** alguns mecanismos antivírus podem sinalizar o `.exe` do Windows porque ele baixa e instala outros aplicativos e se atualiza automaticamente. Sua comprovação de construção e SHA-256 acima mostram que é exatamente o arquivo que o GitHub construiu a partir deste código. O falso positivo foi reportado.
- **Sem servidor de logs:** o aplicativo não possui endereço para enviar logs ou relatórios.
- **A chave de assinatura do Android** pertence apenas às edições públicas do aGolden; seu certificado não nomeia nenhuma pessoa (`CN=aGolden public edition`).
- **Construa você mesmo:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC:

  Windows (Node.js 22):

  ```
  cd desktop
  mkdir web & copy ..\ui\index.html web\index.html
  npm install
  npm run dist
  ```

Linux (Node.js 22):

  ```
  cd desktop
  mkdir -p web && cp ../ui/index.html web/index.html
  npm install
  npm run dist:linux
  ```

Android (JDK 17, Android SDK, Gradle 8.9):

  ```
  cd android
  gradle :app:assembleRelease
  ```

## Removendo

> ⚠️ **Restaurar o app** e **Desinstalar** não podem ser desfeitos: eles excluem onde ele encontrou seus apps, seu histórico de atualizações, suas configurações e sua chave Claude. Os apps que ele instalou permanecem até que você os desinstale.

**Pelo app:** Configurações → **Zona de Perigo** (vermelho escuro, recolhido até que você o abra). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que permanece; nada acontece a menos que você diga Sim.

- **Restaurar o app** esvazia sua pasta `Settings` e a abre novamente.
- **Desinstalar** remove suas pastas `Settings` e `bin`, seus atalhos e a inicialização com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é excluído apenas quando estiver dentro de sua própria pasta; caso contrário, exclua-o você mesmo). Os apps que
  ele instalou permanecem. No Android, Desinstalar abre a tela de desinstalação do próprio Android.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenHub.exe` onde quer que você o tenha colocado, então `C:\Users\<you>\aGolden\aGoldenHub`
e a pasta *Menu Iniciar → aGolden* se você quiser que suas configurações e atalhos desapareçam. Os apps que ele instalou permanecem até que você os desinstale
(pelo Hub, ou excluindo sua pasta em `C:\Users\<you>\aGolden`, ou `%LOCALAPPDATA%\Programs\<App>` para instalações mais antigas).
**Atualizar tudo** atualiza o próprio aGoldenHub por último. Configurações tem um histórico de atualizações (últimas 500 linhas, **Limpar o log**).

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenHub.AppImage`, então `~/aGolden/aGoldenHub`. Os apps que ele instalou permanecem em
`~/Applications` até que você os desinstale. Se você ativou *Iniciar ao fazer login*, desative-o primeiro (ou exclua seu arquivo em
`~/.config/autostart`). Uma chave mantida em seu sistema keyring permanece lá até que você a remova com o app de keyring da sua área de trabalho.

**Android:** desinstale-o como qualquer app (pressione e segure seu ícone → Desinstalar); seus dados vão com ele.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit) e Android 10 ou mais recente.
- A ordenação por uso está desativada até que você a ative; no Android, também requer *acesso ao uso*.
- Um projeto pessoal, fornecido como está, sem garantia.
- Encontrou um bug? [Abrir uma issue](../../issues/new/choose) (evite incluir informações pessoais). Um problema de segurança? Veja [SECURITY.md](.github/SECURITY.md).

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). Cada lançamento também lista os arquivos modificados desde o anterior, com um link para a comparação linha a linha.

## Licença

[MIT](LICENSE).

## Sobre

Todos os apps aGolden em um só lugar, no Windows, Linux e Android: o que está instalado, qual a versão, o que há de novo e um clique para instalar, abrir, atualizar ou desinstalá-los. Sem conta, sem rastreamento.
