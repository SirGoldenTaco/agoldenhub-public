<!-- source-sha256: 5b194855e9f6d04d140ea80881d65b3c5ddb5d01d87850e3667da242b1fc9f0b -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenHub" width="100%"></p>

# aGoldenHub

Windows, Linux, Android에서 모든 aGolden 앱을 한 곳에서 관리하세요: 이 장치에 설치된 앱, 버전, 최신 버전 확인은 물론이고, 원클릭으로 설치, 실행, 업데이트 또는 제거할 수 있습니다.

무료 및 오픈 소스입니다. 다운로드는 이 저장소의 코드로 GitHub에서 빌드되며, 직접 확인할 수 있습니다 (자세한 내용은 [직접 확인하기](#checking-it-yourself) 참조).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15개 언어: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 및 繁體中文. English를 제외한 모든 언어는 로컬 AI 모델로 번역되었으며 이후 검토되었습니다. 몇몇 문장은 영어로 남아 있거나 약간 어색하게 읽힐 수 있습니다. 수정 사항은 언제든지 환영합니다 (이슈를 열어주세요).

앱은 장치에 해당 언어가 설정되어 있는 경우 해당 언어로 열리고, 그렇지 않은 경우 영어로 열립니다. **설정 → 언어**에서 언제든지 변경할 수 있습니다. 검색 상자가 있는 접을 수 있는 메뉴이며, 각 언어는 해당 언어 이름으로 표시됩니다. 모든 텍스트는 앱 자체에 포함되어 있습니다 (`ui/lang/`): 온라인으로 번역되거나 다운로드되는 내용은 없습니다.

## 특별 감사

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 인간 두뇌, 테스트 및 아이디어 제공
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간 두뇌, 테스트 및 아이디어 제공
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 인간 두뇌, 테스트 및 아이디어 제공
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간 두뇌, 테스트 및 아이디어 제공

## 미리 보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-apps-dark.png"><img src="docs/screenshots/hub-apps-dark.png" width="420" alt="Your apps (one opened on the right)"></a><br><b>앱 목록 (오른쪽에 하나 열림)</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-apps-light.png"><img src="docs/screenshots/hub-apps-light.png" width="420" alt="Light theme"></a><br><b>라이트 테마</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-settings-dark.png"><img src="docs/screenshots/hub-settings-dark.png" width="420" alt="Settings"></a><br><b>설정</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-phone-amoled.png"><img src="docs/screenshots/hub-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Android (AMOLED)에서</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/hub-update-dark.png"><img src="docs/screenshots/hub-update-dark.png" width="420" alt="Check for updates"></a><br><b>업데이트 확인</b></td></tr>
</table>

<sub>스크린샷은 이 코드로 만들어진 앱 자체이며, 가상의 앱 목록 (설치된 앱, 버전, 새로운 기능)으로 시작되었습니다: 실제 PC에서 가져온 내용은 없으며, 경로는 `C:\Users\You\…`로 표시됩니다. 휴대폰 사진은 같은 페이지를 휴대폰 크기의 Android 모양으로 보여 줍니다.</sub>

## 처음 실행

처음 실행할 때 (그리고 업데이트 후 한 번), 짧은 **시작 설정**이 모든 설정을 한 번에 몇 개씩 안내합니다. 변경하지 않으면 아무것도 바뀌지 않습니다. **시작 설정 건너뛰기**는 모든 설정을 그대로 두고, 설정 → 시작 설정 → **시작 설정 다시 실행**을 통해 다시 표시할 수 있습니다. **종료 전 확인** (설정, 꺼짐)은 X 버튼 및 종료 시 먼저 확인 메시지를 표시합니다.

## 작동 방식

- **aGolden 앱들을 한 곳에:** [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public), [aGoldenSpecs](https://github.com/SirGoldenTaco/agoldenspecs-public), [aGoldenNoise](https://github.com/SirGoldenTaco/agoldennoise-public) 및 [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), 그리고 [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app), [aGoldenFinder](https://github.com/SirGoldenTaco/agoldenfinder-public), [aGoldenReaction](https://github.com/SirGoldenTaco/agoldenreaction-public), [aGoldenEditor](https://github.com/SirGoldenTaco/agoldeneditor-public), [aGoldenConverter](https://github.com/SirGoldenTaco/agoldenconverter-public), [aGoldenGIF](https://github.com/SirGoldenTaco/agoldengif-public), [aGoldenCapture](https://github.com/SirGoldenTaco/agoldencapture-public) 및 [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public)를 Windows 및 Linux에서 사용할 수 있으며, 현재 버전과 최신 버전을 확인할 수 있습니다. [aGoldenNovelMaker](https://github.com/SirGoldenTaco/agoldennovelmaker-public)와 [aGoldenCOF](https://github.com/SirGoldenTaco/agoldencof-public)도 있습니다(Windows).
- **원클릭:** 설치, 실행, 업데이트, 제거, 그리고 각 앱의 GitHub 페이지로 이동합니다. Windows 및 Linux에서는 설치된 앱의 카드에서 **폴더 열기** 및 **파일**을 클릭하면 해당 앱이 설치된 폴더와 파일 폴더가 열립니다.
- **타일로 보는 앱 목록:** 검색 상자 (이름 및 설명 검색; **Esc** 키로 지우기)와 필터: **모든 앱**, **업데이트**, **실행 중**, **설치됨**, **설치되지 않음**. 초록색 점은 실행 중인 앱을, **↑**는 업데이트가 있는 앱을 표시합니다. 타일을 클릭하면 해당 앱의 상세 정보와 버튼이 표시되고 (컴퓨터에서는 오른쪽에 표시; **✕** 또는 **Esc** 키로 닫기), 더블 클릭하면 설치된 앱이 열립니다.
- **최초 실행:** aGoldenHub가 GitHub에 업데이트를 확인하기 전까지는 *업데이트 확인을 눌러 설치 가능한 앱을 확인하세요*라는 메시지가 표시됩니다 (Android: *아래로 당기세요…*). 별도로 요청하는 것은 없습니다.
- **타일 순서:** aGoldenHub가 먼저, 그다음 현재 실행 중인 앱, 그다음 설치된 다른 앱 (마지막으로 사용한 앱이 먼저), 그다음 설치되지 않은 앱, 마지막으로 이 장치에 설치할 수 없는 앱 순서입니다. "마지막으로 사용한 앱"은 이 컴퓨터에서 이미 표시되는 정보만 사용합니다: 각 앱이 창 위치를 마지막으로 저장한 날짜 (자체 `window.json` / `tray.json` 파일 읽기), aGoldenHub 시작 이후에 열린 앱 (메모리에 저장, 저장되지 않음), 그리고 *앱 사용량으로 정렬*이 켜져 있는 경우 이전에 여기서 열었던 앱과 마지막으로 전면에 있던 앱입니다.
- **정렬 (Windows 및 Linux):** 검색 옆의 **정렬** 메뉴로 타일을 **기본 순서**(위), **A–Z**, **최근 사용**, **자주 사용** 순으로 놓습니다(자주 사용은 *사용 빈도에 따라 앱 정렬*이 켜져 있을 때만 집계되며, 꺼져 있으면 최근 사용과 같습니다). aGoldenHub는 맨 앞에 있고, 이 기기가 선택을 기억합니다.
- **앱 실행:** 해당 타일 또는 버튼이 금색으로 깜빡이며 **aGoldenX가 실행 중입니다!**라는 메시지를 표시합니다 (이미 실행 중인 앱은 전면으로 가져오고 **aGoldenX가 실행되었습니다**라고 표시). 15초 후에 실행되지 않거나 Windows 관리자 프롬프트에서 "아니오"를 선택하면 해당 메시지가 표시됩니다 (*시작되지 않음*, *Windows 프롬프트에서 취소됨*). 이 PC에서만 어떤 프로그램을 실행할지 묻고, 온라인으로 정보를 보내지는 않습니다.
- **업데이트 확인:** 모든 앱을 한 번에 확인하고 (Windows: 상단 버튼; Android: 아래로 당기기) 결과를 표시하며, **모두 업데이트** 및 **나중에** 옵션을 제공합니다. **모두 업데이트** 또는 앱 자체의 **업데이트** 버튼을 누를 때까지 다운로드는 시작되지 않으며, *업데이트 확인 시 즉시 설치* (설정 → 업데이트, 꺼짐)를 켜면 예외입니다.
- **업데이트 화면:** 앱 업데이트 중에는 확인된 앱, 다운로드 및 설치되는 각 앱의 진행 상황을 타임라인으로 표시하며, **이 앱까지만 중지**, 업데이트되지 않은 앱에 대한 **다시 시도**, 그리고 **앱 목록으로 돌아가기** 옵션을 제공합니다. *업데이트 화면 자동 닫기* (설정 → 업데이트, 꺼짐)는 모든 업데이트가 완료되면 설정된 시간 후에 화면을 닫습니다.
- **종료되지 않는 앱:** (관리자 권한으로 실행 중이거나 스스로 재시작하는 앱) 업데이트, 제거, 중지 또는 강제 종료할 수 있습니다. Hub는 먼저 해당 앱의 `Settings` 폴더에 작은 메모 파일 (`quit.txt`)을 통해 종료를 요청한 다음 종료하고, 실패하는 경우에만 Windows에 관리자 권한을 요청하여 종료합니다 (Windows 프롬프트; **아니오**를 선택하면 실행 상태로 유지). 업데이트 전에 열려 있던 앱은 업데이트 후에 다시 열립니다.
- **모든 다운로드 확인:** SHA-256 해시 값이 GitHub에 나열된 릴리스의 해시 값과 일치해야 설치됩니다.
- **앱 설치 위치 (Windows):** **설치**를 클릭하면 먼저 위치를 묻습니다 (Windows; Linux 앱은 `~/Applications`에 설치되며, 각 앱은 설정 및 파일을 `~/aGolden/<app>`에 저장합니다). 기본적으로 Windows 계정 폴더인 `C:\Users\<you>\aGolden\<app>` (앱의 .exe 파일, `Settings` 및 `Files` 폴더가 함께 저장됨) 또는 **다른 폴더 선택…** 옵션을 선택할 수 있으며, *바탕 화면에 바로 가기 만들기* 확인란을 선택 해제할 수 있습니다 (마지막 선택 사항이 기억됨). `C:\Users\<you>\aGolden` 폴더는 해당 계정만 열 수 있습니다 (나머지 사용자 폴더와 동일). **설정 → 새 앱 설치 위치**에서 기본 폴더를 선택할 수 있습니다. 선택한 폴더는 자체 권한을 유지합니다: 드라이브 루트 (`C:\`, `D:\`)에 만든 폴더는 PC의 모든 계정에서 열 수 있으므로, aGoldenHub가 새롭고 비어 있는 폴더를 발견하면 해당 계정에만 열 권한을 부여합니다 (Windows의 `icacls.exe` 사용). 기존 폴더를 선택하면 다른 계정에서도 앱과 파일에 접근할 수 있습니다. 다른 위치에 이미 설치된 앱 (예: 이전 버전의 `%LOCALAPPDATA%\Programs`)은 해당 위치에서 유지되고 업데이트됩니다.
- **자체 폴더로 이동:** .exe 파일이 다른 곳에 있는 앱은 **자체 폴더로 이동** 옵션을 표시합니다. 이 옵션을 클릭하고 (팝업 창에서 **원본** 및 **대상** 확인) .exe 파일을 `C:\Users\<you>\aGolden\<app>`으로 이동하고, 바로 가기 및 "Windows 시작 시 실행" 설정을 따라가며, 이전 폴더가 비어 있으면 삭제합니다. aGoldenHub도 자체적으로 이 작업을 수행할 수 있습니다 (새 폴더에서 다시 시작). .exe 파일은 "예"를 선택해야 이동됩니다.
- **다른 앱에 대한 명령 창 없음:** 다른 앱을 설치하거나 업데이트할 때 aGoldenHub는 새 .exe 파일만 복사합니다 (다른 것은 시작되지 않음). aGoldenHub 자체를 업데이트할 때만 잠시 명령 창이 나타납니다 (Windows의 명령 프롬프트가 새 aGoldenHub.exe 파일을 배치한 후 열립니다). 팝업 창에서 먼저 알려줍니다.
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)**는 다른 앱과 마찬가지로 Windows에서 하나의 .exe 파일입니다.
- **Linux:** 앱은 `~/Applications` (자신의 폴더, 관리자 권한 불필요)에 설치됩니다. 선택 사항 (기본적으로 꺼짐): *앱 메뉴에 앱 추가* (각 앱에 대한 작은 `.desktop` 파일이 `~/.local/share/applications`에 생성됨).
- **업데이트 알림 (선택 사항):** *업데이트 알림*을 켜기 전까지는 꺼져 있습니다. 하루에 몇 번 확인하며, Windows에서는 트레이에서 알림을 받습니다.
- **인터넷은 꺼진 상태로 시작합니다.** 설정 → AI/인터넷 → **인터넷**은 Hub를 처음 열 때 꺼져 있습니다: 이 장치에 설치된 것만 표시하며, 확인, 설치 및 업데이트는 켜기 전까지 *이 앱에서 인터넷이 꺼져 있습니다*라고 표시합니다. 다시 끄면 먼저 중지되는 모든 항목을 보여 줍니다. 이 설정으로 중지되지 않는 것: *업데이트 알림* (설정 → 일반, 별도 스위치, 꺼짐). Android에서는 인터넷을 끄면 이것도 중지됩니다.
- **✨ 새로운 기능 (선택 사항):** 선택한 AI가 업데이트 내용을 평이한 언어로 알려 줍니다. 다시 읽을 수 있도록 보관됩니다: 앱 타일과 설정 → 업데이트(Hub는 최근 5개, 다른 앱은 각각 최근 3개). *업데이트 후 새로운 기능을 자동으로 읽기*(설정 → 일반, 꺼짐): 누르지 않아도 업데이트할 때마다 한 번 읽습니다.
- **AI는 끔으로 시작합니다.** 설정 → AI/인터넷 → **✨ 응답 제공자**는 **끔**으로 시작합니다: 모든 ✨ 버튼이 숨겨지고 어떤 정보도 AI로 전송되지 않습니다. 선택 항목: **Claude** (자신의 Claude API 키), **OpenRouter** (자신의 OpenRouter 키; 무료 또는 유료 모델), **기타 서비스** (직접 입력한 OpenAI 호환 주소 및 키) 및 **이 PC에서 (Ollama)** (이 컴퓨터의 모델: 아무것도 밖으로 나가지 않음). 인터넷이 꺼져 있으면 Ollama만 응답할 수 있습니다.
- **백업 (선택 사항, 꺼짐):** 설정 옆의 저장 아이콘. Hub 설정의 사본 (설정 파일 및 페이지 자체 설정; 키는 비밀번호로 잠긴 사본에만 포함)이 선택한 위치로 저장됩니다: **폴더** (OneDrive, Google Drive 또는 Dropbox 폴더도 가능), **USB 키** (연결될 때 복사) 또는 **WebDAV / Nextcloud** (직접 입력한 주소; 인터넷이 켜져 있을 때만). **변경할 때마다**, **하루에 한 번** 또는 **누를 때만**; 각 위치에 마지막 10개 사본이 보관되며, 모든 사본은 `C:\Users\<you>\aGolden\aGoldenHub\Backups`에도 보관됩니다. **비밀번호로 잠그기**: 사본이 암호화됩니다 (AES-256-GCM, scrypt로 비밀번호에서 만든 키 사용). 비밀번호는 복구할 수 없습니다. **비교**는 사본이 무엇을 바꿀지 보여 주고 **되돌리기**는 사본을 복원합니다 (먼저 현재 상태의 사본을 만듭니다). 각 사본은 PC 이름 대신 가상의 레이블 (예: *PC 4F2A*)로 장치를 표시합니다. Android에서는 설정에 있습니다: 앱 자체, 선택한 **폴더**(SD 카드나 USB 메모리도 가능) 또는 **WebDAV / Nextcloud**에 사본을 보관합니다.
- **터치스크린:** 왼쪽 또는 오른쪽으로 스와이프하여 탭을 전환합니다.
- **앱 사용량으로 정렬 (선택 사항, 꺼짐):** aGoldenHub 실행 중인 앱과 여기서 열었던 앱을 기록하여 가장 많이 사용하는 앱을 먼저 표시합니다 (자세한 내용은 *접근하는 정보* 참조). **끄기: 아무것도 기록되지 않으며**, 기록된 정보는 삭제되고, 목록은 알파벳순으로 유지되며, 상단 타일은 위에서 설명한 대로 작동합니다.
- **관리자 권한으로 실행 (선택 사항, Windows, 꺼짐, 앱별):** 해당 권한으로 이점을 얻을 수 있는 앱에만 적용되며, 그렇지 않은 앱은 **관리자 권한으로 실행해도 이점이 없습니다!** 메시지를 표시합니다. 먼저 켜면 aGoldenHub의 팝업 창이 열립니다: **관리자 권한으로 <앱>을 실행하면:** 해당 앱의 목록과 함께 해당 의미 (PC에 대한 완전한 액세스, Windows에서 매번 묻기)가 표시됩니다. **켜기**를 선택해야 켜지고 (**취소**, **✕** 및 **Esc** 키는 끄기 상태로 유지됩니다). 그런 다음 aGoldenHub는 Windows의 *관리자 권한으로 실행* 프롬프트를 통해 해당 앱을 실행하며, 매번 묻습니다. **아니오**를 선택하면 닫힙니다. aGoldenHub에서 열었을 때만 적용됩니다. 앱을 제거하면 설정이 지워지고, 새 설치는 해당 설정 없이 시작됩니다. 정말 필요한 앱에만 켜세요. 타일 보기에서 관리자 권한으로 실행하도록 설정된 앱은 금색 **관리자** 표시가 나타나고, 설정할 수 있지만 설정되지 않은 앱은 회색으로 표시됩니다.

  | App | 관리자 권한으로 실행 시 추가 기능 |
|---|---|
| [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) | 빠른 드라이브 읽기 (Space 및 Find를 위한 전체 NTFS 드라이브의 파일 테이블); Windows 임시 파일, Windows 업데이트 다운로드, Delivery Optimization 캐시, 전체 메모리 덤프, NVIDIA 드라이버 설치 잔여물 및 Windows의 이전 설정 로그 정리; 관리자만 열 수 있는 폴더 읽기 |
| [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) | 게임의 크래시 덤프 활성화/비활성화, 드라이브 상태 확인 및 네트워크 카드 문제 해결 (Windows의 반복적인 질문 없이) |
| 다른 모든 앱 | 관리자 권한으로 실행해도 이점 없음! |

- **Android 루팅 (선택 사항, 꺼짐):** *묻지 않고 설치*는 Android 프롬프트 없이 설치합니다. *앱 자동 업데이트*는 백그라운드에서 앱을 최신 상태로 유지합니다. 사용자가 시작하는 검사 외에는 업데이트가 자동으로 설치되는 유일한 방법입니다.
- **시작 메뉴 바로 가기 (선택 사항, 꺼짐, Windows):** *앱 설치 시 시작 메뉴 바로 가기 추가*. 꺼짐: **열기**를 사용하여 Hub에서 앱을 엽니다.
- **완전 제거:** 앱의 .exe, `Settings` 및 보조 프로그램 (`bin`), 시작 메뉴 및 바탕 화면 바로 가기, "Windows 시작 시 실행" 항목을 제거합니다. 저장된 **파일**은 *저장된 파일도 삭제 (N개 파일, X MB)* (기본적으로 선택 해제, 저장된 파일이 있는 경우에만 표시)를 선택하지 않는 한 유지됩니다. 사용자가 선택한 폴더에 저장된 파일은 항상 유지됩니다. ⚠️ 제거를 되돌릴 수 없습니다. 설정에 저장된 내용(예: [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public)의 초안 및 내 밈, [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public)의 타이머 및 알람 또는 [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public)의 저장된 스캔)이 삭제됩니다.
- **테마 설정:** Light, Dark 및 AMOLED 테마, 텍스트 크기; 시스템 트레이에 최소화/닫기 및 *Windows 시작 시 실행* (Linux: *로그인 시 시작*), 모두 꺼짐. Linux에서는 트레이 아이콘에 AppIndicator 지원이 필요합니다 (GNOME에서는 확장 프로그램).
- **설정 → 로그 (Windows 및 Linux):** Hub는 문제를 찾는 데 도움이 되도록 자체 오류의 짧은 목록을 이 컴퓨터에만 보관합니다. `Settings` 폴더의 `logs\errors.txt`, 최대 512 KB, 이전 파일 하나가 더 있습니다. 아무것도 보내지 않습니다. **내 로그 내보내기…**는 개인 정보(사용자 이름, 이 컴퓨터 이름, 홈 폴더, 이메일과 인터넷 주소, 키)를 먼저 제거한 사본을 저장하며, 저장하기 전에 보여 줍니다. **로그 삭제**로 비울 수 있고, 초기화해도 비워집니다.
- **설정 → 앱 위치 (Windows 및 Linux):** aGoldenHub 자체 `.exe`(AppImage)가 있는 곳입니다. **보기**는 그 폴더를 엽니다. **이동…**은 고른 폴더로 복사하고, 확인하면 그곳에서 다시 시작합니다. 'Windows 시작 시'와 바탕 화면, 시작 메뉴, 작업 표시줄의 바로 가기도 함께 옮겨지며, 새 사본이 실행되면 이전 파일은 삭제됩니다. 설정은 그대로 있습니다.

**모든 기능은 기본적으로 꺼져 있습니다.** 설정의 모든 스위치는 앱을 처음 열 때 꺼져 있으며 (인터넷도 꺼져 있고 AI는 끔), 인터넷을 켜고 무언가를 누를 때까지 앱이 온라인에 접속하지 않습니다. 테마는 테마를 선택할 때까지 장치의 Light/Dark 설정에 따릅니다.

## 다운로드 및 실행

### Windows 10 / 11 (64비트)
1. [최신 릴리스](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest)에서 **`aGoldenHub.exe`**를 다운로드합니다.
2. 실행합니다. 설치할 필요는 없습니다.
3. 파일이 코드 서명되지 않았기 때문에 (매년 비용이 발생합니다), Windows에서 *"Windows에서 PC를 보호했습니다"*라는 메시지가 표시될 수 있습니다. **자세히 → 그래도 실행**을 클릭하세요. 파일이 실제로 이 코드로 빌드되었는지 확인하려면 [직접 확인하기](#checking-it-yourself)를 참조하세요.

### Linux (64-bit)
1. [최신 릴리스](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest)에서 **`aGoldenHub.AppImage`**를 다운로드합니다.
2. 실행 가능하게 만듭니다: 오른쪽 클릭 → 속성 → *파일을 프로그램으로 실행하도록 허용* 또는 `chmod +x aGoldenHub.AppImage`.
3. 실행합니다. 설치할 필요가 없으며 관리자 권한이 필요하지 않습니다. 앱을 설치하는 곳과 같이 `~/Applications`와 같은 곳에 보관하십시오. 열리지 않으면 터미널에서 시작하여 이유를 확인하십시오. 일부 시스템에서는 AppImage에 FUSE 2가 필요합니다 (Ubuntu 24.04 이상: `sudo apt install libfuse2t64`).

### Android 10 이상
1. 휴대폰에서 [최신 릴리스](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest)에서 **`aGoldenHub.apk`**를 다운로드합니다.
2. 앱을 열고 Android에서 요청할 때 브라우저가 앱을 설치하도록 허용합니다.
3. 설치합니다. 업데이트는 이 저장소에서만 제공됩니다.

.exe 및 AppImage는 파일을 넣은 모든 폴더에서 실행되며, 언제든지 이동할 수 있습니다. 앱이 저장하는 내용은
자체 폴더( [저장 위치](#where-it-keeps-things) 참조)에 있으며, 앱 옆에는 저장되지 않습니다.

## 어디에 저장하는가

- **Windows:** 앱이 저장하는 모든 것은 Windows 계정의 한 폴더인 `C:\Users\<you>\aGolden\aGoldenHub`에 있습니다:
  `Settings` (설정 목록, 설정, 업데이트 로그, 각 앱에 대해 GitHub가 마지막으로 응답한 내용 (최신 버전, 다운로드 링크), GitHub 시간 제한이 끝나는 시간 (도달한 경우), *관리자 권한으로 실행*으로 설정한 앱, 설치 폴더 및 데스크톱 바로 가기 선택, 키 (추가한 경우) 및 사용량 정렬이 켜진 경우 사용량 데이터), `Backups` (백업을 사용하는 경우에만) 및 앱에 헬퍼 프로그램이 필요한 경우 `bin` (시작 전에 SHA-256으로 확인; 임시 폴더에서 실행되는 것은 없음). 계정만 열 수 있으므로 공유 PC의 각 계정은 자체 폴더를 갖습니다.
- **Linux:** `~/aGolden/aGoldenHub`와 동일합니다.
- **Android:** 설정 및 키는 앱 내부에 저장됩니다.
- **.exe (또는 AppImage)는 모든 폴더에 위치할 수 있으며** 언제든지 이동할 수 있습니다. 위치에 의존하는 것은 없습니다. 스스로 이동하지 않습니다.
- **이전 버전에서 전환하는 경우:** 설정이 `%APPDATA%\aGoldenHub` (Linux `~/.config/aGoldenHub`)에서 한 번 이동하며, 이전 폴더는 복사가 확인된 후에만 제거됩니다. 이전 버전에서 사용하던 파일 폴더가 여전히 파일을 포함하고 있는 경우 계속 사용됩니다 (스스로 이동하지 않음).
- **키와 비밀번호 (AI 키, WebDAV 및 백업 비밀번호)는 암호화되어 저장됩니다:** Windows에서는 계정에 대한 Windows 자체 보호 (DPAPI)를 사용하여, Linux에서는 시스템 키링 (키링이 없는 경우: 앱이 실행되는 동안만, 따라서 다음에 다시 입력해야 함), Android에서는 Android Keystore를 사용합니다. 이전 버전에서 일반 텍스트로 저장된 키는 처음 읽을 때 암호화됩니다.

## PC에서 변경되는 부분

### Windows
| | |
|---|---|
| **읽기** | *앱 사용량으로 정렬*이 켜져 있는 경우에만: 프로그램 이름이 앞에 오고, 30초마다 (aGolden 앱 내 시간만 계산). 실행 중인 프로그램 목록 (어떤 aGolden 앱이 열려 있는지 표시). 바탕 화면, 다운로드 및 문서 폴더, aGolden 앱의 `.exe` 이름만 검색하여 한 단계 깊이까지. 해당 `.exe` 파일에 찍힌 버전 정보. 각 aGolden 앱의 `window.json` / `tray.json` 자체의 날짜 (날짜만), 타일 순서를 위해. |
| **쓰기** | 앱에서 작업을 수행할 때만 해당 앱의 `Settings` 폴더에 작은 메모 파일 작성: `quit.txt` (업데이트, 제거, 중지 또는 강제 종료를 요청) 또는 `raise.txt` (이미 열려 있는 앱을 앞으로 가져오도록 요청). 앱은 읽으면 메모를 삭제하고, Hub는 가져가지 않은 메모를 삭제합니다. `C:\Users\<you>\aGolden\aGoldenHub\Settings` (목록, 설정, *관리자 권한으로 실행*으로 설정한 앱, 키 (추가한 경우, 암호화됨) 및 **사용량 정렬이 켜져 있는 경우에만** 여기서 열었던 앱과 각 aGolden 앱의 일일 사용 시간 (60일 동안); 끄면 사용 정보는 저장되지 않고 이전 버전에서 저장된 정보는 삭제됩니다). 설치된 앱은 `C:\Users\<you>\aGolden\<App>` (또는 *새 앱 설치 위치* 폴더)에 설치되고, 단축키는 *시작 메뉴 → aGolden*에만 표시되는데, 이를 켜야 합니다. 백업이 켜져 있을 때만: `C:\Users\<you>\aGolden\aGoldenHub\Backups` 및 선택한 폴더 또는 USB 키에 사본을 저장합니다. 자체 오류의 짧은 목록(설정 → 로그)을 `Settings\logs`에 이 PC에만 보관하며, 보내지 않습니다. |
| **Windows 변경 사항** | *Windows 시작 시 실행*을 켠 경우에만: 사용자 시작 목록에 항목 하나 추가. 앱 제거 시 해당 앱의 시작 항목 및 단축키도 제거됩니다. *새 앱 설치 위치*에서 드라이브의 빈 새 폴더를 선택한 경우에만: 해당 폴더의 권한이 사용자 계정으로만 설정됩니다 (`icacls.exe`). *앱 위치 → 이동…*을 누르고 확인한 경우에만: aGoldenHub의 `.exe`를 고른 폴더로 복사하고, 시작 항목과 바로 가기(바탕 화면, 시작 메뉴, 작업 표시줄)가 새 사본을 가리키게 하며, 이전 파일을 삭제합니다. |
| **시작 메뉴 항목** | 앱이 처음 알림을 표시할 때 Windows에 이 앱의 항목이 하나 만들어집니다. 앱은 시작할 때마다 이 항목(및 작업 표시줄에 고정된 사본)이 보관 중인 `.exe`를 여는지 확인하므로 업데이트 후에도 아이콘과 항목이 제대로 작동합니다. 시작 메뉴의 다른 것은 건드리지 않습니다. |
| **시작하는 프로그램** | 열었던 앱. 자체 헬퍼 `aghelper.exe` (실행 중인 프로그램 목록, 앱 닫기 및 *관리자 권한으로 실행*이 켜져 있는 앱에 대해서만 Windows의 *관리자 권한으로 실행* 프롬프트로 엽니다). `icacls.exe` (위와 같이 드라이브의 새 폴더에 대해서만). 앱 업데이트, 제거, 중지 또는 강제 종료 시 다른 방법으로 닫을 수 없는 경우 PowerShell의 *관리자 권한으로 실행*을 통해 Windows 자체의 `taskkill.exe` (아래 참조). |
| **관리자 권한** | aGoldenHub 자체는 관리자 권한으로 실행되지 않습니다. Windows 프롬프트는 두 가지 경우에만 나타납니다: *관리자 권한으로 실행* (앱별로 끔)은 매번 해당 앱을 통해 엽니다. 앱 업데이트, 제거, 중지 또는 강제 종료 시 메모 또는 종료로 닫을 수 없는 경우 Hub는 한 번 종료를 요청합니다 (**아니오**를 선택하면 실행 상태로 유지하고 알립니다). |

### Linux
| | |
|---|---|
| **읽기** | *앱 사용량에 따라 정렬*이 켜져 있을 때만: 프로그램 이름 (앞에 표시), 30초마다. 실행 중인 프로그램 목록 (어떤 aGolden 앱이 열려 있는지 표시). `~/Applications`, 바탕 화면, 다운로드 및 문서, 한 폴더 깊이까지 검색하며 aGolden 앱의 `.AppImage` 이름만 찾습니다. |
| **쓰기** | `~/aGolden/aGoldenHub/Settings` (목록, 설정, 키 (추가한 경우, 암호화됨) 및 사용량 정렬이 켜져 있을 때 각 aGolden 앱의 60일간의 일일 사용 시간). 설치된 앱은 `~/Applications`에 저장되고, 앱 메뉴 항목은 해당 옵션을 켜면 `~/.local/share/applications`에 저장됩니다. 백업이 켜져 있을 때만: `~/aGolden/aGoldenHub/Backups` 및 선택한 폴더 또는 USB 키에 사본을 저장합니다. 자체 오류의 짧은 목록(설정 → 로그)을 `Settings/logs`에 이 PC에만 보관하며, 보내지 않습니다. |
| **시스템 변경 사항** | *로그인 시 시작*을 켜면: `~/.config/autostart`에 하나의 파일이 생성되며, 끄면 제거됩니다. *앱 위치 → 이동…*을 누르고 확인한 경우에만: AppImage를 고른 폴더로 복사하고, 자동 시작 파일이 새 사본을 가리키게 하며, 이전 파일을 삭제합니다. |
| **관리자 권한** | 요청하지 않습니다. |

### Android
| | |
|---|---|
| **읽기** | 설치된 aGolden 앱 목록입니다. 사용 시간은 *사용 접근 권한*을 Android 설정에서 허용하는 경우에만 기록됩니다. |
| **쓰기** | 자체 개인 저장 공간 및 설치 중 다운로드된 `.apk` 파일입니다. 백업이 켜져 있을 때만: 선택한 폴더에 설정 사본. |
| **권한** | 인터넷; 앱 설치 및 제거 (Android에서 매번 묻습니다); 알림 ( *업데이트 알림*을 켤 때만 요청); 시작 시 실행 및 백그라운드 작업 (알림 또는 root *자동 업데이트*를 위해); 사용 접근 권한 (허용하는 경우에만). 4개의 aGolden 공개 앱만 확인할 수 있습니다. |
| **루트 (선택 사항)** | root 관리자에서 허용하는 경우에만: Android에서 매번 묻지 않도록 `pm install`을 사용하여 업데이트를 설치합니다. |

## 인터넷을 통해 전송되는 정보

**기본적으로:** 아무것도 전송하지 않습니다. **인터넷** (설정 → AI/인터넷)은 꺼진 상태로 시작합니다: 켜기 전까지는 아래 내용이 하나도 일어나지 않으며, 예외는 *업데이트 알림*을 켠 경우입니다 (별도 스위치). 인터넷이 켜져 있으면 *업데이트 확인* (Windows 및 Linux) 또는 아래로 당기기 (Android)를 누르거나, *업데이트 알림*을 켜면 하루에 몇 번 확인합니다. 업데이트 확인을 시작한 직후 *업데이트 확인 시 즉시 설치*가 켜져 있거나, Android에서 루트 권한이 있고 *앱 자동 업데이트*가 켜져 있는 경우를 제외하고는 아무것도 자동으로 설치되지 않습니다. Android에서는 *업데이트 알림*도 인터넷이 켜질 때까지 기다립니다. 새로운 기능은 *업데이트 후 새로운 기능을 자동으로 읽기*를 켠 경우에만 자동으로 읽습니다.

- **Windows에서는** 기본 철자 검사기가 꺼져 있으므로 앱을 열 때 철자 사전이 다운로드되지 않습니다.

기타 모든 작업은 기능을 사용할 때만 발생합니다.

- **업데이트 확인:** Windows 및 Linux에서는 해당 앱의 릴리스 페이지에서 각 앱의 최신 버전을 `github.com`에서 읽고, 버전이 변경된 앱에 대해서만 `api.github.com`에 파일 링크, 크기 및 SHA-256을 요청합니다. Android에서는 매번 `api.github.com`에 요청합니다. 앱은 aGolden 공개 저장소(`agolden…-public` 저장소 및 Windows의 `agoldendiagnose-app`)입니다. 계정이나 토큰은 필요하지 않습니다. GitHub는 계정 없이 수행되는 요청 수를 제한합니다 (네트워크 주소당 시간당 60회). 제한에 도달하면 Hub에서 다시 시도할 시간을 알려줍니다.
- **설치 / 업데이트 / 모두 업데이트:** 업데이트 확인을 누르거나 (또는 업데이트 확인을 시작한 직후 *즉시 설치*가 켜져 있는 경우) 해당 앱의 `.exe`, `.AppImage` 또는 `.apk`를 GitHub 릴리스에서 다운로드합니다 (`github.com`의 릴리스 자체 다운로드 링크 또는 `api.github.com`에서 제공하는 링크. GitHub는 파일을 파일 호스트인 `githubusercontent.com` 주소에서 전송합니다). 사용하기 전에 SHA-256을 GitHub와 비교하여 확인합니다.
- **✨ 새로운 기능 (선택 사항, AI는 끔으로 시작):** 현재 버전과 GitHub의 최신 버전 간의 변경 목록 (커밋 메시지)을 가져와서 선택한 AI로 전송합니다: `api.anthropic.com` (Claude, 자신의 키), `openrouter.ai` (OpenRouter, 자신의 키), 직접 입력한 주소 (기타 서비스, 자신의 키) 또는 `127.0.0.1:11434` (이 컴퓨터의 Ollama: 아무것도 밖으로 나가지 않음). *업데이트 후 새로운 기능을 자동으로 읽기*가 켜져 있으면(처음에는 꺼짐) 누르지 않아도 업데이트할 때마다 한 번 이 작업을 합니다. AI가 꺼져 있으면 GitHub에만 물어보고 메모를 그대로 보여 줍니다.
- **AI 설정:** 모델 목록은 `openrouter.ai`, 직접 입력한 주소 (해당 `/models`) 또는 이 컴퓨터의 Ollama에서 가져옵니다. **연결 테스트**는 선택한 서비스에 짧은 질문 하나를 보냅니다.
- **WebDAV / Nextcloud로 백업 (선택 사항, 꺼짐):** 각 사본은 직접 입력한 주소로 사용자 이름 및 비밀번호와 함께 전송되며, 인터넷이 켜져 있을 때만 전송됩니다.

- **aGoldenHub 카드 및 막대** (설정 → aGoldenHub): 카드는 다른 공개 aGolden 앱 중 하나를 표시하며, 다음으로 연결되는 링크가 있습니다.
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **앱 하단에 aGoldenHub 막대 표시** (기본적으로 꺼짐)는 해당 앱을 탐색하는 막대를 추가합니다. 둘 다
  일반 링크입니다. 클릭할 때까지 아무것도 로드되거나 전송되지 않습니다.

이것이 코드에 포함된 주소의 전체 목록입니다. 계정, 광고, 분석 또는 로그 서버는 없습니다. 추가한 키는 장치에 (암호화되어) 남아 해당 서비스로만 전송됩니다. 그 서비스의 요금은 해당 서비스의 자신의 계정에 청구됩니다.

## 팝업 및 명령 창

모든 질문과 메시지는 앱 자체의 팝업으로, 고유한 모양을 갖습니다. 명령 창은 두 가지 경우에만 표시되며, 앱 내 팝업이 먼저 해당 작업을 설명합니다. 업데이트 설치 시 (**v…으로 업데이트**, **강제 업데이트** 또는 **업데이트 확인 시 즉시 설치**: Windows의 명령 프롬프트는 앱이 닫힐 때까지 기다린 후 이전 .exe 파일을 새 버전으로 대체하고 앱을 다시 열고 자체적으로 닫습니다.) 그리고 위험 구역의 **앱 재설정** / **제거** (앱이 닫힌 후 작업을 완료합니다.) 시에 해당합니다.

**강제 종료** (이미 실행 중인 앱을 두 번째로 열 때 제공): 실행 중인 앱이 관리자 권한으로 실행되고 Windows에서 종료를 거부하는 경우 팝업이 이를 알리고 먼저 확인합니다. **예**를 선택한 후에만 앱이 한 번 Windows PowerShell을 창 없이 시작하여 Windows에 관리자 권한을 요청합니다 (Windows는 자체 질문을 표시함). 그리고 해당 복사본을 닫습니다. 다른 작업은 수행되지 않습니다. **아니요**를 선택하면 모든 것이 그대로 유지됩니다.

**종료하시겠습니까?** 질문 (종료 전 확인이 켜져 있을 때 표시)에는 **다시 묻지 않기** 확인란이 있습니다. 이 확인란을 선택하고 **종료**를 누르면 **종료 전 확인**이 꺼지고 설정에서 다시 켤 수 있습니다. 다른 팝업에는 이러한 확인란이 없으며, 위험 구역 및 파일 이동 또는 삭제 작업은 매번 확인합니다.

## 직접 확인하기

- **코드:** 앱이 실행되는 모든 것은 이 저장소에 있습니다 (`desktop/` 및 `ui/`는 Windows 및 Linux용, `android/`는 Android용).
- **GitHub에서 빌드:** 모든 릴리스는 이 코드에서 GitHub Actions에 의해 생성됩니다 ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub 자체 서버에서 빌드되며, 수동으로 업로드되는 것은 없습니다. 각 릴리스는 커밋을 명시하고 정확한 빌드에 대한 링크를 제공합니다.
- **서명된 증명:** GitHub는 각 파일을 생성한 빌드를 기록합니다. [GitHub CLI](https://cli.github.com)를 사용하면:

  ```
  gh attestation verify aGoldenHub.exe -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.apk -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.AppImage -R SirGoldenTaco/agoldenhub-public
  ```

- **SHA-256 및 VirusTotal:** 각 릴리스는 모든 파일의 SHA-256을 나열하고 VirusTotal 검사 링크(약 70개의 백신 엔진)를 제공합니다.
- **백신 경고:** 일부 백신 엔진은 앱을 다운로드하고 다른 앱을 설치하며 자체 업데이트를 수행하기 때문에 Windows `.exe` 파일을 위협으로 표시할 수 있습니다. 위의 빌드 증명 및 SHA-256은 GitHub에서 이 코드로 빌드된 파일임을 보여줍니다. 오탐은 이미 보고되었습니다.
- **로그 서버 없음:** 이 앱은 로그나 보고서를 보낼 주소가 없습니다.
- **Android 서명 키**는 aGolden 공개 에디션에만 속하며, 인증서 이름에 개인 정보가 없습니다 (`CN=aGolden public edition`).
- **직접 빌드:** 저장소를 포크하고 *앱 빌드* 워크플로우를 실행하거나 PC에서:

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

## 제거하기

> ⚠️ **앱 초기화** 및 **제거**는 되돌릴 수 없습니다. 앱이 앱을 찾았던 위치, 업데이트 기록, 설정 및 키가 삭제됩니다. 앱이 설치한 앱은 제거할 때까지 유지되며, 백업 사본 (`Backups` 및 선택한 위치)도 마찬가지입니다: 없애려면 직접 삭제하세요.

**앱 내에서:** 설정 → **위험 구역** (진한 빨간색, 열기 전까지 접혀 있음). 버튼을 3번 누른 다음 앱이 한 번 더 묻고 무엇이 삭제되고 무엇이 유지되는지 정확히 보여줍니다. 예라고 말하지 않으면 아무 일도 일어나지 않습니다.

- **앱 초기화**는 `Settings` 폴더를 비우고 다시 엽니다.
- **제거**는 `Settings` 및 `bin`, 바로 가기, Windows 시작 시 (Linux: 로그인 시) 항목을 제거한 다음 .exe 파일이 있는 위치를 알려줍니다 (자신의 폴더 안에 있는 경우에만 삭제되고, 그렇지 않은 경우 직접 삭제해야 합니다). 앱이 설치한 앱은 유지됩니다. Android에서는 제거를 누르면 Android 자체의 제거 화면이 열립니다.

**수동으로:**

**Windows:** 닫고 (트레이에서도) `aGoldenHub.exe` 파일을 어디에 두었든 삭제한 다음 `C:\Users\<you>\aGolden\aGoldenHub` 및 *시작 메뉴 → aGolden* 폴더 (설정 및 바로 가기를 제거하려면)를 삭제합니다. 앱이 설치한 앱은 제거할 때까지 유지됩니다 (허브에서, 또는 `C:\Users\<you>\aGolden`의 폴더를 삭제하거나, 이전 설치의 경우 `%LOCALAPPDATA%\Programs\<App>`).
**모두 업데이트**는 aGoldenHub 자체를 마지막으로 업데이트합니다. 설정에는 업데이트 로그 (마지막 500줄, **로그 지우기**)가 있습니다.

**Linux:** 닫고 (트레이에서도) `aGoldenHub.AppImage` 파일을 삭제한 다음 `~/aGolden/aGoldenHub`를 삭제합니다. 앱이 설치한 앱은 `~/Applications`에 남아 있으므로 제거해야 합니다. *로그인 시 시작*을 켜둔 경우 먼저 끄거나 (`~/.config/autostart`의 파일을 삭제합니다). 시스템 키링에 저장된 키는 데스크톱 키링 앱으로 제거할 때까지 남아 있습니다.

**Android:** 다른 앱처럼 제거합니다 (아이콘을 길게 눌러 → 제거); 데이터도 함께 삭제됩니다.

## Notes

- Windows 10 / 11 (64비트), Linux (64비트) 및 Android 10 이상.
- 사용량 정렬 기능은 활성화하기 전까지 꺼져 있습니다. Android에서는 *사용 접근 권한*도 필요합니다.
- 개인적인 프로젝트이며, 보증 없이 제공됩니다.
- 버그를 발견하셨나요? [새 이슈 열기](../../issues/new/choose) (개인 정보는 포함하지 마세요). 보안 문제가 있나요? [SECURITY.md](.github/SECURITY.md)를 참조하세요. 앱에서는 **설정 → 아이디어 제안 또는 버그 신고** (이 페이지가 열리며, 앱 자체는 아무것도 보내지 않습니다).

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참조하세요. 각 릴리스에는 이전 릴리스 이후 변경된 파일 목록과 함께 줄별 비교 링크가 포함되어 있습니다.

## 라이선스

[MIT](LICENSE).

## About

Windows, Linux, Android에서 모든 aGolden 앱을 한 곳에서 관리하세요: 설치된 앱, 버전, 새로운 기능 확인은 물론, 클릭 한 번으로 설치, 실행, 업데이트 또는 제거할 수 있습니다. 계정 등록이나 추적은 없습니다. 🚀
