# Blvxx Engineering Board

Общая GitHub Project-доска для задач из публичных репозиториев. Исходные issues и pull requests остаются в своих репозиториях — доска нужна для общей приоритизации и статуса.

## Самый простой способ: один запуск в Windows

1. Открой [CREATE-ENGINEERING-BOARD.cmd](../scripts/CREATE-ENGINEERING-BOARD.cmd) в репозитории и скачай файл на компьютер (Raw → Save).
2. Запусти скачанный файл двойным щелчком.
3. Если разрешение **Projects** ещё не выдано, GitHub CLI запросит его в браузере один раз. После успешной выдачи повторная авторизация при следующих запусках не нужна.
4. Дождись ссылки на готовую доску в окне.

Launcher сам проверяет наличие GitHub CLI и, если возможно, устанавливает его через Windows Package Manager (winget). Затем он скачивает PowerShell bootstrapper из этого репозитория и запускает его. Если winget отсутствует, GitHub CLI можно установить бесплатно с [cli.github.com](https://cli.github.com/), после чего запустить файл повторно.

Вход выполняется напрямую между GitHub CLI и GitHub на твоём компьютере. Пароль и токен не передаются в этот репозиторий или ChatGPT. Нужен интернет и подтверждение разрешения Projects в аккаунте.

## Ручной способ

Если GitHub CLI уже установлен, открой PowerShell:

~~~powershell
gh auth login
gh repo clone blvxx/portfolio
Set-Location portfolio
.\scripts\create_engineering_board.ps1
~~~

Скрипт идемпотентен: повторно использует доску с названием Blvxx Engineering Board, сначала проверяет уже выданное разрешение Projects и запрашивает его только при явной ошибке нехватки scope, добавляет только отсутствующие поля, связывает публичные репозитории и проверяет результат чтением. Windows CI проверяет PowerShell-синтаксис и выполняет три mock-сценария — первое создание, повторный запуск без повторной авторизации и восстановление при отсутствии Projects scope — без создания реальных ресурсов в аккаунте. Репозитории находятся через команду gh repo list с параметром --visibility public; имена приватных репозиториев не запрашиваются и не используются.

Поддерживаемые команды и флаги сверены с текущим руководством GitHub CLI: [Projects](https://cli.github.com/manual/gh_project), [project field-create](https://cli.github.com/manual/gh_project_field-create), [reference](https://cli.github.com/manual/gh_help_reference).

## Поля доски

| Поле | Тип | Значения / назначение |
|---|---|---|
| Status | Встроенное поле | Todo, In Progress, Done |
| Priority | Single select | P0, P1, P2, P3 |
| Project | Text | Имя репозитория или продуктовой области |
| Work item kind | Single select | Feature, Bug, Tech Debt, Documentation, Automation |
| Effort points | Number | Относительная оценка |

## Рекомендуемые представления

- **Board:** Todo → In Progress → Done.
- **P0 / P1:** приоритетные задачи по надёжности, релизам и автоматизации.
- **By project:** группировка по репозиторию.
- **Automation:** задачи по инструментарию, CI и генератору.

После создания настрой представления в интерфейсе GitHub Projects. Сам bootstrapper создаёт поля и связи, но не перестраивает пользовательские views.

## Автоматическое добавление issues

Открой Project → меню справа сверху → Workflows → **Auto-add to project** → Edit. Выбери репозиторий и фильтр, например is:issue,pr или более узкий фильтр по labels. Сохрани и включи workflow.

GitHub ограничивает количество Auto-add workflows тарифом: на Free — 1, Pro и Team — 5, Enterprise — 20. Поэтому сначала проверь лимит своего тарифа; если одного workflow недостаточно для всех репозиториев, используй приоритетные проекты и ручное добавление для остальных. Auto-add применяется к новым или обновлённым совпадающим элементам, а не заполняет автоматически весь исторический backlog. См. [официальную документацию GitHub](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/adding-items-automatically).

## Рабочие правила

1. Новая задача создаётся как issue в исходном репозитории.
2. Ставь Priority, Work item kind и Effort points при добавлении на доску.
3. Раз в неделю просматривай P0/P1 и обновляй следующий шаг в реестре портфолио.
4. Закрывай задачу только после проверки результата и evidence в исходном репозитории.
5. Не включай автоматическое закрытие issues, слияние PR или изменения кода.
