<!-- source-sha256: 66eae1098439c5fa3e4eb4fae24c1d3c72f6d059d5704e0c77a5b0fd94239985 -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenHub

Todas las aplicaciones de aGolden en un solo lugar, en Windows, Linux y Android: qué está instalado en este dispositivo, qué versión, la versión más reciente y un clic para instalar, abrir, actualizar o desinstalar cualquiera de ellas.

Gratuito y de código abierto. Las descargas se crean a partir del código de este repositorio por GitHub, y puedes verificarlo tú mismo (ver [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos menos el inglés fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o leerse un poco rígidas. Las correcciones son bienvenidas (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Settings → Language** lo cambia en
cualquier momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito en su propio nombre. Todo el texto está en la app misma (`ui/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-apps-dark.png"><img src="docs/screenshots/hub-apps-dark.png" width="420" alt="Your apps"></a><br><b>Your apps</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-apps-light.png"><img src="docs/screenshots/hub-apps-light.png" width="420" alt="Light theme"></a><br><b>Tema claro</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-settings-dark.png"><img src="docs/screenshots/hub-settings-dark.png" width="420" alt="Settings"></a><br><b>Configuración</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-phone-amoled.png"><img src="docs/screenshots/hub-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>En Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-tiles-dark.png"><img src="docs/screenshots/hub-tiles-dark.png" width="420" alt="Tiles view (gold and grey Admin marks)"></a><br><b>Vista de mosaicos (marcas de Administrador en dorado y gris)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la app creada a partir de este código (la pequeña etiqueta *Web* / *Android* junto a su nombre es el modo de vista previa en el que se tomaron). Las apps, versiones y rutas mostradas son inventadas (`C:\Users\You\…`).</sub>

## Primera ejecución

La primera vez que lo abras (y una vez después de una actualización), un breve **Asistente de configuración inicial** te guiará a través de cada configuración, una pantalla a la vez. Nada cambia a menos que lo modifiques; **Omitir el asistente de configuración inicial** deja todo como está, y Configuración → Asistente de configuración inicial → **Ejecutar el asistente de configuración inicial de nuevo** lo muestra nuevamente. **Preguntar antes de salir** (Configuración, desactivado) hace que la X y Salir pregunten primero.

## Qué hace

- **Todas las apps de aGolden en una lista:** [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public), [aGoldenSpecs](https://github.com/SirGoldenTaco/agoldenspecs-public), [aGoldenNoise](https://github.com/SirGoldenTaco/agoldennoise-public) y [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), además de [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app), [aGoldenFinder](https://github.com/SirGoldenTaco/agoldenfinder-public), [aGoldenReaction](https://github.com/SirGoldenTaco/agoldenreaction-public), [aGoldenEditor](https://github.com/SirGoldenTaco/agoldeneditor-public), [aGoldenConverter](https://github.com/SirGoldenTaco/agoldenconverter-public), [aGoldenGIF](https://github.com/SirGoldenTaco/agoldengif-public), [aGoldenCapture](https://github.com/SirGoldenTaco/agoldencapture-public) y [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) en Windows y Linux, con la versión que tienes y la más reciente.
- **Un clic:** Instalar, Abrir, Actualizar, Desinstalar, y un enlace a la página de GitHub de cada app. En Windows y Linux, **Abrir carpeta** y **Archivos** en la tarjeta de una app instalada abren la carpeta donde está instalada y su carpeta de archivos.
- **Búsqueda y vistas:** una caja de búsqueda (nombres y descripciones; **Esc** la borra) y cuatro vistas: **Tarjetas**, **Cuadrícula**, **Lista** y **Mosaicos** (también en Configuración → Pantalla; se guardan en este dispositivo). En **Mosaicos**, un clic abre los detalles de la app como un pop-up (**✕**, **Esc** o un clic fuera lo cierra).
- **Primer inicio:** hasta que aGoldenHub le pregunte a GitHub una vez, una línea dice *Pulsa Comprobar actualizaciones para ver qué puedes instalar* (Android: *Desliza hacia abajo…*). Nada se pregunta por sí solo.
- **Los mosaicos de la parte superior** (un clic abre una app instalada): primero las apps que se están ejecutando (contorno dorado), luego las más usadas recientemente, luego el resto; una app que abres se mueve inmediatamente después de las que se están ejecutando. "Más usadas recientemente" es solo lo que este ordenador ya muestra: la fecha en que cada app guardó dónde estaba su ventana (su propio `window.json` / `tray.json`, solo se lee), las apps abiertas desde aGoldenHub desde que se inició (se guardan en memoria, no se guardan), y, solo con *Ordenar mis apps según cuánto las uso* activado, las apps abiertas desde aquí antes y la app cuya ventana estaba última en primer plano.
- **Abrir una app:** su mosaico o botón pulsa en dorado y dice **¡aGoldenX se está abriendo!** hasta que se esté ejecutando (una app que ya se estaba ejecutando se trae al frente y dice **aGoldenX está abierta**). Si no se ejecuta después de 15 segundos, o No en el aviso de administrador de Windows: lo dice (*no se inició*, *Cancelado en el aviso de Windows*). Solo este PC pregunta qué programas se ejecutan; nada se envía en línea.
- **Comprobar actualizaciones:** comprueba todas las apps a la vez (Windows: el botón de la parte superior; Android: desliza hacia abajo) y muestra lo que encontró, con **Actualizar todo** y **Más tarde**. Nada se descarga hasta que pulses **Actualizar todo** o el propio **Actualizar** de una app, a menos que actives *Instalar inmediatamente cuando pulse Comprobar actualizaciones* (Configuración → Actualizaciones, desactivado).
- **La pantalla de actualización:** mientras las apps se actualizan, una línea de tiempo muestra lo que se comprobó y cada app mientras se descarga e instala, con **Detener después de esta**, **Intentar de nuevo** en una app que no se actualizó y **Volver a las apps**. *Cerrar la pantalla de actualización por sí sola* (Configuración → Actualizaciones, desactivado) la cierra después de los segundos que establezcas, solo cuando todo haya ido bien.
- **Una app que no se cierra** (una que se ejecuta como administrador, o una que se reinicia sola) aún se puede actualizar, desinstalar, detener o forzar a cerrar: el Hub primero le pide que se cierre a través de un pequeño archivo de nota (`quit.txt`) en su propia carpeta `Settings`, luego la termina, y solo si eso falla pide a Windows derechos de administrador para terminarla (un aviso de Windows; **No** la deja ejecutándose). Una app que estaba abierta antes de su actualización se vuelve a abrir después.
- **Cada descarga se comprueba:** su SHA-256 debe coincidir con el que GitHub enumera para esa versión, o no se instala.
- **Dónde van las apps (Windows):** **Instalar** pregunta dónde primero (Windows; en Linux las apps van a `~/Applications`, cada una manteniendo su configuración y archivos en `~/aGolden/<app>`): por defecto la carpeta de tu propia cuenta de Windows, `C:\Users\<tu>\aGolden\<app>` (el .exe de la app allí, sus `Settings` y `Files` al lado), o **Elegir otra carpeta…**, con una casilla sin marcar *Poner un acceso directo en mi escritorio* (tu última elección se recuerda). Solo tu cuenta puede abrir `C:\Users\<tu>\aGolden` (como el resto de tu carpeta de usuario), por lo que cada cuenta en un PC compartido tiene la suya propia. **Configuración → Instalar nuevas apps en** elige la carpeta predeterminada. Una carpeta que elijas mantiene sus propios permisos: una creada directamente en una unidad (`C:\`, `D:\`) puede ser abierta por todas las cuentas del PC, por lo que si aGoldenHub la encuentra nueva y vacía allí, la abre solo a tu cuenta (con el propio `icacls.exe` de Windows). Una carpeta existente que elijas que otras cuentas puedan abrir deja tus apps y sus archivos abiertos a ellas también. Las apps ya instaladas en otro lugar (por ejemplo, `%LOCALAPPDATA%\Programs`, de versiones anteriores) permanecen y se actualizan allí.
- **Mover a su propia carpeta:** una app cuyo .exe está en otro lugar muestra **Mover a su propia carpeta**: solo cuando pulses en ella (y digas que sí en un pop-up que muestre **Desde** y **A**), su .exe va a `C:\Users\<tu>\aGolden\<app>`, sus accesos directos y "iniciar con Windows" le siguen, y su carpeta antigua se elimina si está vacía. aGoldenHub puede hacer lo mismo por sí mismo (luego se reinicia desde la nueva carpeta). Ningún .exe se mueve sin ese sí.
- **Ninguna ventana de comandos para otras apps:** al instalar o actualizar otra app, aGoldenHub copia el nuevo .exe por sí mismo (no se inicia nada más). Solo al actualizar aGoldenHub se muestra una pequeña ventana de comandos durante unos segundos (el propio aviso de Windows pone el nuevo aGoldenHub.exe en su lugar después de cerrarse, luego lo vuelve a abrir); su pop-up lo dice primero.
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)** es un .exe en Windows, como las demás.
- **En Linux:** las apps van a `~/Applications` (tu propia carpeta, sin derechos de administrador). Opcional (desactivado): *Añadir apps al menú de apps* (un pequeño archivo `.desktop` por app en `~/.local/share/applications`).
- **Notificaciones de actualización (opcional):** desactivadas hasta que actives *Informarme de las actualizaciones*; comprobadas unas pocas veces al día, en Windows desde la bandeja del sistema.
- **✨ ¿Qué hay de nuevo (opcional)?:** con tu propia clave API de Claude: lo que cambió en una actualización, en palabras sencillas.
- **La IA se mantiene fuera de la vista hasta que la quieras.** Configuración → **Mostrar funciones de IA** comienza desactivado: hasta que lo actives, nada sobre la IA se muestra en ninguna parte de la app, todas las configuraciones de IA están desactivadas y nada se envía nunca a una IA.
- **Ordenar mis apps según cuánto las uso (opcional, desactivado):** anota qué app está en primer plano mientras se ejecuta aGoldenHub y qué apps abres desde aquí, solo en este PC, para poner las que más usas primero (ver *¿Qué toca*). **Desactivado: no se anota nada**, y lo que se anotó antes se olvida; la lista permanece alfabética y los mosaicos de la parte superior funcionan como se describe arriba.
- **Ejecutar como administrador (opcional, Windows, desactivado, por app):** solo en las apps que ganan algo con ello; las demás dicen **¡No se gana nada con administrador!** en su lugar. Activar primero abre el propio pop-up de aGoldenHub: **Como administrador, <app> también puede:** con la lista de esa app, luego lo que significa (acceso total al PC, Windows pregunta cada vez). Solo **Activar** lo activa (**Cancelar**, **✕** y **Esc** lo dejan desactivado). Luego aGoldenHub abre esa app a través de su propio ayudante con el aviso *Ejecutar como administrador* de Windows, cada vez; **No** la deja cerrada. Solo cuando se abre desde aGoldenHub. Desinstalar una app lo borra, y una nueva instalación comienza sin él. Activar solo para una app que realmente lo necesite. En la vista de mosaicos, una app configurada para abrirse como administrador muestra una marca dorada **Admin**; una app instalada que podría pero no está configurada para hacerlo muestra la misma marca en gris.

  | App | Como administrador también puede |
|---|---|
| [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) | Lectura rápida de unidades (la tabla de archivos de una unidad NTFS completa, para Espacio y Buscar); limpieza de archivos temporales de Windows, descargas de Windows Update, la caché de Optimización de entrega, el volcado de memoria completo, restos del instalador de controladores NVIDIA y los registros antiguos de configuración de Windows; lectura de las carpetas que solo pueden abrir los administradores |
| [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) | Volcados de memoria de un juego activados o desactivados, comprobación del estado del disco y corrección de la tarjeta de red, sin que Windows pregunte cada vez |
| Cualquier otra app | ¡Nada que ganar con administrador! |

- **Root en Android (opcional, desactivado):** *Instalar sin preguntar* instala sin la solicitud de Android; *Actualizar mis apps automáticamente* mantiene tus apps actualizadas en segundo plano. Aparte de *Instalar ahora* (para las comprobaciones que inicias), es la única forma en que las actualizaciones se instalan solas.
- **Accesos directos del menú Inicio (opcional, desactivado, Windows):** *Añadir un acceso directo al menú Inicio al instalar una app*. Desactivado: abre tus apps desde el Hub con **Abrir**.
- **Desinstalación limpia:** elimina el .exe de la app, su `Settings` y programas auxiliares (`bin`), sus accesos directos del menú Inicio y del escritorio y su entrada de "iniciar con Windows". Sus **Archivos** guardados permanecen a menos que actives *También eliminar mis archivos guardados (N archivos, X MB)* (desactivado, se muestra solo si hay archivos guardados); los archivos que guardó en una carpeta que elegiste siempre permanecen. ⚠️ La desinstalación no se puede deshacer: elimina lo que la app guarda en su configuración, por ejemplo, los borradores y mis memes de [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), los temporizadores y alarmas de [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public) o los escaneos guardados de [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public).
- **Tu apariencia:** Temas claro, oscuro y AMOLED, tamaño del texto; minimizar / cerrar a la bandeja del sistema y *Iniciar con Windows* (Linux: *Iniciar al iniciar sesión*), todo desactivado. En Linux, el icono de la bandeja necesita soporte para AppIndicator (en GNOME, una extensión).

**Todo empieza desactivado.** Cada interruptor en Configuración está desactivado la primera vez que lo abres, y la app no se conecta hasta que presionas algo. El tema sigue la configuración de claro/oscuro de tu dispositivo hasta que eliges uno.

## Descargar y ejecutar

### Windows 10 / 11 (64-bit)
1. Descarga **`aGoldenHub.exe`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Ejecútalo. No requiere instalación.
3. El archivo no está firmado digitalmente (eso cuesta dinero cada año), por lo que Windows podría mostrar *"Windows protegió tu PC"*: haz clic en **Más información → Ejecutar de todos modos**. Para asegurarte de que el archivo realmente se compiló a partir de este código, consulta [Verificarlo por ti mismo](#checking-it-yourself).

### Linux (64-bit)
1. Descarga **`aGoldenHub.AppImage`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Hazlo ejecutable: clic derecho → Propiedades → *Permitir ejecutar el archivo como programa*, o `chmod +x aGoldenHub.AppImage`.
3. Ábrelo. No hay nada que instalar, no se requieren derechos de administrador. Mantenlo en cualquier lugar, por ejemplo en `~/Applications` junto con las aplicaciones que instala. Si no se abre, inícialo desde una terminal para ver por qué; algunos sistemas necesitan FUSE 2 para AppImages (Ubuntu 24.04 o posterior: `sudo apt install libfuse2t64`).

### Android 10 o superior
1. Descarga **`aGoldenHub.apk`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) en tu teléfono.
2. Ábrelo y permite que tu navegador instale aplicaciones cuando Android lo solicite.
3. Instala. Las actualizaciones provienen únicamente de este repositorio.

El .exe y el AppImage se ejecutan desde cualquier carpeta en la que los coloques, y puedes moverlos en cualquier momento: lo que la aplicación guarda está en su propia carpeta (ver [Dónde guarda las cosas](#where-it-keeps-things)), nunca junto a ella.

## Donde guarda las cosas

- **Windows:** todo lo que guarda la app está en una carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenHub`:
  `Settings` (su lista, configuraciones, registro de actualizaciones, lo que GitHub respondió por última vez para cada app (versión más reciente, enlaces de descarga), la hora en que termina el límite horario de GitHub si se alcanzó, las apps que configuraste para *Ejecutar como administrador*, tus elecciones de carpeta de instalación y acceso directo al escritorio, tu clave de Claude si agregas una, y datos de uso solo con la clasificación de uso activada) y, si la app necesita un programa auxiliar, `bin` (verificado contra su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, por lo que cada cuenta
  en una PC compartida tiene la suya propia.
- **Linux:** lo mismo, en `~/aGolden/aGoldenHub`.
- **Android:** la configuración y las claves permanecen dentro de la app.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo en cualquier momento: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Migrando desde una versión anterior:** su configuración se mueve aquí una vez desde `%APPDATA%\aGoldenHub` (Linux `~/.config/aGoldenHub`);
  la carpeta antigua se elimina solo después de que se verifique la copia. Una carpeta de archivos que usaba una versión anterior y que aún contiene
  archivos sigue siendo utilizada (nada se mueve por sí solo).
- **Las claves (tu clave de API de Claude) se guardan encriptadas:** en Windows con la propia protección de Windows para tu cuenta (DPAPI), en Linux en el
  anillo de claves del sistema (sin un anillo de claves: solo mientras la app se ejecuta, por lo que la ingresas nuevamente la próxima vez), en Android en el Android Keystore.
  Una que una versión anterior guardaba en texto plano se encripta la primera vez que se lee.

## Lo que afecta en tu PC

### Windows
| | |
|---|---|
| **Lee** | Solo si *Ordenar mis apps por cuánto las uso* está activado: el nombre del programa al frente, cada 30 s (solo se cuenta el tiempo en las apps de aGolden). La lista de programas en ejecución (para mostrar qué apps de aGolden están abiertas). Escritorio, Descargas y Documentos, una carpeta de profundidad, buscando solo los nombres de los archivos `.exe` de las apps de aGolden. La versión estampada en esos archivos `.exe`. La fecha (solo la fecha) de cada `window.json` / `tray.json` de su propia app de aGolden, para el orden de los mosaicos. |
| **Escribe** | Un pequeño archivo de nota en la propia carpeta `Settings` de otra app de aGolden, solo cuando actúas sobre esa app: `quit.txt` (le pide que se cierre, para una actualización, desinstalación, Detener o Forzar el cierre) o `raise.txt` (le pide a una app que ya está abierta que salga al frente). La app borra la nota cuando la lee; el Hub borra una que no se tomó. `C:\Users\<you>\aGolden\aGoldenHub\Settings` (su lista, configuraciones, las apps que estableces en *Ejecutar como administrador*, tu clave de Claude si agregas una, encriptada y, **solo con la ordenación por uso activada**, qué apps abriste desde aquí y minutos por día en cada app de aGolden durante 60 días; con ella desactivada, no se guarda nada sobre el uso y lo que una versión anterior guardó se borra). Las apps que instala van en `C:\Users\<you>\aGolden\<App>` (o la carpeta en *Instalar nuevas apps en*); accesos directos en *Menú Inicio → aGolden* solo si lo activas. |
| **Cambios en Windows** | Solo si activas *Iniciar con Windows*: una entrada en la lista de inicio de tu usuario. Desinstalar una app elimina la entrada de inicio y el acceso directo de esa app. Solo si eliges una carpeta nueva y vacía directamente en una unidad en *Instalar nuevas apps en*: sus permisos se establecen solo para tu cuenta (`icacls.exe`). |
| **Programas que inicia** | Las apps que abres. Su propio ayudante `aghelper.exe` (lista los programas en ejecución, cierra una app y, solo con *Ejecutar como administrador* activado para esa app, la abre a través del aviso *Ejecutar como administrador* de Windows). `icacls.exe` (solo para una carpeta nueva en una unidad, como se mencionó anteriormente). El propio `taskkill.exe` de Windows a través de PowerShell's *Ejecutar como administrador*, solo cuando una app que actualizas, desinstalas, detienes o fuerzas el cierre no pudo cerrarse de ninguna otra manera (ver abajo). |
| **Derechos de administrador** | aGoldenHub en sí nunca se ejecuta como administrador. El aviso de Windows aparece solo en dos casos: *Ejecutar como administrador* (desactivado, por app) abre esa app a través de él, cada vez; y cuando una app que actualizas, desinstalas, detienes o fuerzas el cierre no pudo cerrarse por su nota o por terminarla, el Hub pregunta una vez para terminarla (**No** la deja en ejecución y lo indica). |

### Linux
| | |
|---|---|
| **Lee** | Solo si *Ordenar mis aplicaciones por cuánto las uso* está activado: el nombre del programa al frente, cada 30 s. La lista de programas en ejecución (para mostrar qué aplicaciones aGolden están abiertas). `~/Applications`, Escritorio, Descargas y Documentos, una carpeta de profundidad, buscando solo los nombres `.AppImage` de las aplicaciones aGolden. |
| **Escribe** | `~/aGolden/aGoldenHub/Settings` (su lista, configuraciones, su clave de Claude si la agrega, encriptada y, solo con la ordenación por uso activada, minutos por día en cada aplicación aGolden durante 60 días). Las aplicaciones que instala van en `~/Applications`; las entradas del menú de aplicaciones en `~/.local/share/applications` solo si lo activa. |
| **Cambios en su sistema** | Solo si activa *Iniciar al iniciar sesión*: un archivo en `~/.config/autostart`, eliminado cuando lo desactiva. |
| **Derechos de administrador** | Nunca se solicita. |

### Android
| | |
|---|---|
| **Lee** | Qué apps de aGolden están instaladas. Cuánto tiempo se usó cada una, solo si concedes *Acceso al uso* en la configuración de Android. |
| **Escribe** | Su propio almacenamiento privado y el `.apk` descargado al instalar. |
| **Permisos** | Internet; instalar y desinstalar apps (Android pregunta cada vez); notificaciones (se pregunta solo cuando activas *Informarme sobre actualizaciones*); ejecutarse al inicio y tareas en segundo plano (solo para notificaciones o root *Actualizar automáticamente*); Acceso al uso (solo si lo concedes). Solo puede ver las 4 apps públicas de aGolden. |
| **Root (opcional)** | Solo si lo permites en tu gestor root: instala las actualizaciones con `pm install` para que Android no pregunte cada vez. |

## Lo que envía a través de Internet

**Por sí sola:** nada. Solo comprueba cuando presionas *Buscar actualizaciones* (Windows y Linux) o tiras hacia abajo (Android), o unas pocas veces al día si activas *Informarme sobre actualizaciones*. Nada se instala por sí solo, excepto: inmediatamente después de una comprobación que iniciaste, si *Instalar inmediatamente cuando presione Buscar actualizaciones* está activado; y en Android con root y *Actualizar mis aplicaciones automáticamente* activado.

- **En Windows,** el corrector ortográfico integrado está desactivado, por lo que no se descarga ningún diccionario de ortografía cuando se abre la aplicación.

Todo lo demás ocurre solo cuando usas la función:

- **Comprobaciones de actualización:** en Windows y Linux, lee la versión más reciente de cada aplicación de la página de lanzamiento de esa aplicación en `github.com` (la dirección del "lanzamiento más reciente") y pregunta a `api.github.com` solo para una aplicación cuya versión haya cambiado, el enlace del archivo, el tamaño y el SHA-256. En Android pregunta a `api.github.com` cada vez. Las aplicaciones son los repositorios públicos de aGolden (los repositorios `agolden…-public` y `agoldendiagnose-app` en Windows). No se necesita cuenta ni token. GitHub limita las solicitudes realizadas sin una cuenta (60 por hora por dirección de red); cuando se alcanza ese límite, el Hub lo indica, con la hora para volver a intentarlo.
- **Instalar / Actualizar / Actualizar todo:** descarga el `.exe`, `.AppImage` o `.apk` de esa aplicación de su lanzamiento en GitHub (el enlace de descarga propio del lanzamiento en `github.com`, o el que proporciona `api.github.com`); GitHub luego envía el archivo desde su host de archivos, una dirección `githubusercontent.com`, solo cuando lo presionas (o inmediatamente después de una comprobación que iniciaste, si *Instalar inmediatamente* está activado). Su SHA-256 se verifica con GitHub antes de usarlo.
- **✨ Novedades (opcional):** obtiene la lista de cambios (mensajes de commit) entre tu versión y la más reciente de GitHub, y la envía a `api.anthropic.com` con tu propia clave API de Claude.

- **La tarjeta y la barra de aGoldenHub** (Configuración → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la aplicación** (desactivada por defecto) agrega una barra que recorre todas ellas. Ambos son
  enlaces simples: nada se carga ni se envía hasta que haces clic en uno.

Esa es la lista completa de direcciones en el código. No hay cuenta, ni anuncios, ni análisis ni servidor de registro. Una clave API de Claude, si la agregas, permanece en tu dispositivo y solo va a `api.anthropic.com` (cada respuesta cuesta unos centavos en tu propia cuenta de Consola de Claude).

## Ventanas emergentes y ventanas de comando

Cada pregunta y mensaje es una ventana emergente propia de la app, con su propia apariencia. Una ventana de comando solo aparece en dos casos, y una ventana emergente dentro de la app lo indica primero, junto con lo que hace: durante la instalación de una actualización (**Actualizar a v…**, **Forzar actualización** o **Instalar inmediatamente al pulsar Comprobar actualizaciones**: el símbolo del sistema propio de Windows espera a que la app se cierre, coloca la nueva versión en lugar del .exe antiguo, abre la app de nuevo y se cierra a sí mismo), y para **Restablecer la app** / **Desinstalar** en la Zona de peligro (finaliza la tarea una vez que la app se ha cerrado).

**Cerrar forzadamente** (se ofrece al abrir una segunda copia mientras una ya está abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, aparece una ventana emergente que lo indica y pregunta primero. Solo después de **Sí** la app inicia Windows PowerShell una vez, sin ventana, para pedir a Windows derechos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo tal como está.

La pregunta **¿Salir…?** (que se muestra cuando **Preguntar antes de salir** está activada) tiene una casilla **No volver a preguntar**: marcarla y pulsar **Salir** desactiva **Preguntar antes de salir**, y Configuración la vuelve a activar. Ninguna otra ventana emergente tiene dicha casilla; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Comprobándolo por ti mismo

- **El código:** todo el código que ejecuta la app está en este repositorio (`desktop/` y `ui/` para Windows y Linux, `android/` para Android).
- **Construido por GitHub:** cada lanzamiento se crea con GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub; nada se sube manualmente. Cada lanzamiento nombra el commit y enlaza al build exacto.
- **Atestaciones firmadas:** GitHub firma un registro de qué build creó cada archivo. Con la [CLI de GitHub](https://cli.github.com):

  ```
  gh attestation verify aGoldenHub.exe -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.apk -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.AppImage -R SirGoldenTaco/agoldenhub-public
  ```

- **SHA-256 y VirusTotal:** cada lanzamiento lista el SHA-256 de cada archivo y enlaza a su escaneo en VirusTotal (aproximadamente 70 motores antivirus).
- **Alertas de antivirus:** algunos motores antivirus pueden marcar el `.exe` de Windows porque descarga e instala otras aplicaciones y se actualiza a sí mismo. Su atestación de compilación y SHA-256 anterior demuestran que es exactamente el archivo que GitHub construyó a partir de este código. El falso positivo ha sido reportado.
- **Sin servidor de registro:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **La clave de firma de Android** pertenece únicamente a las ediciones públicas de aGolden; su certificado no nombra a ninguna persona (`CN=aGolden public edition`).
- **Compílalo tú mismo:** bifurca el repositorio y ejecuta el flujo de trabajo *Build apps* (Construir aplicaciones), o en tu PC:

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

## Eliminándolo

> ⚠️ **Restablecer la app** y **Desinstalar** no se pueden deshacer: borran dónde encontró tus apps, su registro de actualizaciones, su configuración y tu clave de Claude. Las apps que instaló permanecen hasta que las desinstales.

**Desde la app:** Configuración → **Zona de peligro** (rojo oscuro, plegada hasta que la abras). Pulsa un botón 3 veces, luego la app
pregunta una vez más y muestra exactamente qué se va y qué permanece; nada ocurre a menos que digas Sí.

- **Restablecer la app** vacía su carpeta `Settings` y la abre de nuevo.
- **Desinstalar** elimina sus carpetas `Settings` y `bin`, sus accesos directos y al inicio con Windows (Linux: al iniciar sesión), luego te
  indica dónde está el .exe (también se elimina solo si está dentro de su propia carpeta; de lo contrario, elimínalo tú mismo). Las apps que
  instaló permanecen. En Android, Desinstalar abre la propia pantalla de desinstalación de Android.

**A mano:**

**Windows:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenHub.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenHub`
y la carpeta *Menú Inicio → aGolden* si quieres que se vayan su configuración y accesos directos. Las apps que instaló permanecen hasta que las desinstales
(desde el Hub, o borrando su carpeta en `C:\Users\<you>\aGolden`, o `%LOCALAPPDATA%\Programs\<App>` para instalaciones más antiguas).
**Actualizar todo** actualiza aGoldenHub en último lugar. Configuración tiene un registro de actualizaciones (últimas 500 líneas, **Borrar el registro**).

**Linux:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenHub.AppImage`, luego `~/aGolden/aGoldenHub`. Las apps que instaló permanecen en
`~/Applications` hasta que las desinstales. Si activaste *Iniciar al iniciar sesión*, desactívala primero (o elimina su archivo en
`~/.config/autostart`). Una clave guardada en tu llavero del sistema permanece allí hasta que la elimines con la app de llavero de tu escritorio.

**Android:** Desinstálala como cualquier app (mantén pulsado su icono → Desinstalar); sus datos se van con ella.

## Notes

- Windows 10 / 11 (64 bits), Linux (64 bits) y Android 10 o posterior.
- La clasificación por uso está desactivada hasta que la actives; en Android también necesita *acceso al uso*.
- Un proyecto personal, proporcionado tal cual, sin garantía.
- ¿Encontraste un error? [Abrir un problema](../../issues/new/choose) (evita incluir datos personales). ¿Un problema de seguridad? Consulta [SECURITY.md](.github/SECURITY.md).

## ¿Qué cambió

Vea [CHANGELOG.md](CHANGELOG.md). Cada lanzamiento también enumera los archivos modificados desde el anterior, con un enlace a la comparación línea por línea.

## Licencia

[MIT](LICENSE).

## About

Todas las apps de aGolden en un solo lugar, en Windows, Linux y Android: qué está instalado, qué versión, qué hay de nuevo, y un clic para instalarlas, abrirlas, actualizarlas o desinstalarlas. Sin cuenta, sin seguimiento.
