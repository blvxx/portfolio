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

Скрипт идемпотентен: повторно использует доску с названием Blvxx Engineering Board, сначала проверяет уже выданное разрешение Projects и запрашивает его только при явной ошибке нехватки scope, добавляет только отсутствующие поля, связывает публичные репозитории и проверяет результат чтением. Windows CI проверяет PowerShell-синтаксис и тестирует создание доски, повторный запуск без повторной авторизации, восстановление при отсутствии Projects scope и публично-ограниченную синхронизацию issue/PR без реальных API-записей. Репозитории находятся через команду gh repo list с параметром --visibility public; имена приватных репозиториев не запрашиваются и не используются.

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

## Автоматическое добавление задач на GitHub Free

На GitHub Free доступен только один встроенный workflow **Auto-add to project**. Он привязывается к одному репозиторию, поэтому для общей доски из 12 публичных репозиториев используем локальный синхронизатор на GitHub CLI вместо 12 отдельных Auto-add правил. Лимит подтверждён [официальной документацией GitHub](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/adding-items-automatically).

### Установка на Windows

**Рекомендуемый способ:** распакуй комплект `Blvxx-Engineering-Board-Sync.zip` целиком в отдельную папку. Все три CMD-файла и оба PowerShell-файла должны оставаться рядом. Не запускай CMD прямо из ZIP-архива и не сохраняй страницу GitHub `blob` с расширением `.cmd`: это HTML, а не исполняемый сценарий.

1. Запусти `PREVIEW-PROJECT-SYNC.cmd`. Это только просмотр: он покажет открытые issues и pull requests, которые пока не входят в доску, но ничего не добавит.
2. Проверь список и количество найденных элементов.
3. Если всё подходит, запусти `INSTALL-PROJECT-SYNC.cmd`.
4. Установщик использует уже сохранённый вход GitHub CLI и проверяет аккаунт blvxx.
5. Первый реальный запуск добавляет все найденные открытые issues и pull requests из публичных репозиториев.
6. Затем создаётся задача Windows Task Scheduler **Blvxx Engineering Board Sync** с запуском каждый час и при следующем входе пользователя в Windows.

PowerShell-скрипты совместимы с Windows PowerShell 5.1; исходники остаются ASCII-only, а распространяемые PS1-файлы в архиве сохранены с UTF-8 BOM. Windows CI проверяет парсинг и тестовый запуск как в PowerShell 7, так и в Windows PowerShell 5.1.

Повторная авторизация не запрашивается, пока GitHub CLI сохраняет действительную сессию. Токен остаётся в локальном хранилище GitHub CLI/Windows; GitHub Secret не создаётся, токен не копируется в репозиторий и не передаётся в ChatGPT.

### Границы и безопасность

- Список репозиториев получается только командой `gh repo list blvxx --visibility public`. Приватные репозитории не запрашиваются.
- На доску добавляются только открытые issues и pull requests. Уже добавленные элементы пропускаются.
- Синхронизатор только добавляет элементы. Он не меняет поля, не закрывает, не архивирует и не удаляет задачи или PR.
- Проверка сначала собирает публичный список и текущие элементы доски; если чтение любого репозитория не удалось, запись не начинается.
- Компьютер должен быть включён и пользователь должен быть вошедшим в Windows в момент запуска задачи. Если компьютер спит, синхронизация выполнится при следующем запуске задачи после пробуждения.
- Журнал: `%LOCALAPPDATA%\BlvxxEngineeringBoardSync\sync.log`.

Чтобы выполнить синхронизацию вручную, запусти сохранённый локально файл `sync_public_project_items.ps1`. Для удаления ежечасной задачи скачай и запусти [REMOVE-PROJECT-SYNC.cmd](https://raw.githubusercontent.com/blvxx/portfolio/main/scripts/REMOVE-PROJECT-SYNC.cmd); локальный скрипт и журнал останутся для диагностики.

GitHub CLI использует команду [gh project item-add](https://cli.github.com/manual/gh_project_item-add), которая добавляет issue или pull request в Project.

## Рабочие правила

1. Новая задача создаётся как issue в исходном репозитории.
2. Ставь Priority, Work item kind и Effort points при добавлении на доску.
3. Раз в неделю просматривай P0/P1 и обновляй следующий шаг в реестре портфолио.
4. Закрывай задачу только после проверки результата и evidence в исходном репозитории.
5. Не включай автоматическое закрытие issues, слияние PR или изменения кода.
