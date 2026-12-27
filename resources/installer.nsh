# electron-builder's uninstaller removes $INSTDIR with everything in it, and /D= may point the installer at a folder full
# of somebody else's files. So the uninstaller deletes only what this build installed, and the installer refuses such a folder.

# Written by scripts/after-pack.cjs: the files, folders and top-level names of this build.
!include "${BUILD_RESOURCES_DIR}\bin\installed-files.nsh"

!macro copilotMakeTemp NAME
  CreateDirectory "$PLUGINSDIR\old-install\${NAME}"
!macroend
!macro copilotMoveOut NAME
  Push "${NAME}"
  Call un.copilotMoveOut
!macroend
!macro copilotMoveBack NAME
  Push "${NAME}"
  Call un.copilotMoveBack
!macroend
!macro copilotDelete NAME
  Push "${NAME}"
  Call un.copilotDelete
!macroend
!macro copilotRemoveDir NAME
  RMDir "$INSTDIR\${NAME}"
!macroend
!macro copilotIsOwn NAME
  ${orIf} $R1 == "${NAME}"
!macroend

# The folder in %APPDATA% the app keeps its data in; a QA build has another one.
!ifndef COPILOT_DATA
  !define COPILOT_DATA "serotonin"
!endif
!define COPILOT_RUN_KEY "Software\Microsoft\Windows\CurrentVersion\Run"

!macro customHeader
  LangString copilot_optTitle ${LANG_ENGLISH} "Options"
  LangString copilot_optTitle ${LANG_RUSSIAN} "Параметры"
  LangString copilot_optTitle ${LANG_UKRAINIAN} "Параметри"
  LangString copilot_optTitle ${LANG_SIMPCHINESE} "选项"
  LangString copilot_optTitle ${LANG_POLISH} "Opcje"
  LangString copilot_optSubtitle ${LANG_ENGLISH} "Choose what to set up. You can change it later."
  LangString copilot_optSubtitle ${LANG_RUSSIAN} "Выберите, что настроить. Позже это можно изменить."
  LangString copilot_optSubtitle ${LANG_UKRAINIAN} "Виберіть, що налаштувати. Пізніше це можна змінити."
  LangString copilot_optSubtitle ${LANG_SIMPCHINESE} "请选择要设置的内容，之后可以更改。"
  LangString copilot_optSubtitle ${LANG_POLISH} "Wybierz, co skonfigurować. Później można to zmienić."
  LangString copilot_optDesktop ${LANG_ENGLISH} "Shortcut on the desktop"
  LangString copilot_optDesktop ${LANG_RUSSIAN} "Ярлык на рабочем столе"
  LangString copilot_optDesktop ${LANG_UKRAINIAN} "Ярлик на робочому столі"
  LangString copilot_optDesktop ${LANG_SIMPCHINESE} "桌面快捷方式"
  LangString copilot_optDesktop ${LANG_POLISH} "Skrót na pulpicie"
  LangString copilot_optMenu ${LANG_ENGLISH} "Shortcut in the Start menu"
  LangString copilot_optMenu ${LANG_RUSSIAN} "Ярлык в меню «Пуск»"
  LangString copilot_optMenu ${LANG_UKRAINIAN} "Ярлик у меню «Пуск»"
  LangString copilot_optMenu ${LANG_SIMPCHINESE} "“开始”菜单快捷方式"
  LangString copilot_optMenu ${LANG_POLISH} "Skrót w menu Start"
  LangString copilot_optStartup ${LANG_ENGLISH} "Start together with Windows, hidden in the tray"
  LangString copilot_optStartup ${LANG_RUSSIAN} "Запускать вместе с Windows, свёрнутым в трей"
  LangString copilot_optStartup ${LANG_UKRAINIAN} "Запускати разом із Windows, згорнутим у трей"
  LangString copilot_optStartup ${LANG_SIMPCHINESE} "随 Windows 启动，并隐藏到托盘"
  LangString copilot_optStartup ${LANG_POLISH} "Uruchamiaj razem z Windows, ukryty w zasobniku"
  LangString copilot_optModels ${LANG_ENGLISH} "The speech recognition model is not part of the installer. The app offers to download it on the first start: from 160 MB to 1.3 GB."
  LangString copilot_optModels ${LANG_RUSSIAN} "Модель распознавания речи в установщик не входит. Приложение предложит скачать её при первом запуске: от 160 МБ до 1,3 ГБ."
  LangString copilot_optModels ${LANG_UKRAINIAN} "Модель розпізнавання мовлення не входить до інсталятора. Застосунок запропонує завантажити її під час першого запуску: від 160 МБ до 1,3 ГБ."
  LangString copilot_optModels ${LANG_SIMPCHINESE} "安装程序不包含语音识别模型。应用会在首次启动时提示下载：160 MB 至 1.3 GB。"
  LangString copilot_optModels ${LANG_POLISH} "Model rozpoznawania mowy nie jest częścią instalatora. Aplikacja zaproponuje pobranie go przy pierwszym uruchomieniu: od 160 MB do 1,3 GB."
  LangString copilot_unApp ${LANG_ENGLISH} "The application"
  LangString copilot_unApp ${LANG_RUSSIAN} "Приложение"
  LangString copilot_unApp ${LANG_UKRAINIAN} "Застосунок"
  LangString copilot_unApp ${LANG_SIMPCHINESE} "应用程序"
  LangString copilot_unApp ${LANG_POLISH} "Aplikacja"
  LangString copilot_unData ${LANG_ENGLISH} "Settings, keys, history and models"
  LangString copilot_unData ${LANG_RUSSIAN} "Настройки, ключи, история и модели"
  LangString copilot_unData ${LANG_UKRAINIAN} "Налаштування, ключі, історія та моделі"
  LangString copilot_unData ${LANG_SIMPCHINESE} "设置、密钥、历史记录和模型"
  LangString copilot_unData ${LANG_POLISH} "Ustawienia, klucze, historia i modele"

  !ifdef BUILD_UNINSTALLER
    Var copilotBusy

    Function un.copilotMoveOut
      Exch $R0
      ${if} $copilotBusy == ""
      ${andIf} ${FileExists} "$INSTDIR\$R0"
        ClearErrors
        Rename "$INSTDIR\$R0" "$PLUGINSDIR\old-install\$R0"
        ${if} ${Errors}
        # I may be running from this very file.
        ${andIf} $R0 != "${UNINSTALL_FILENAME}"
          StrCpy $copilotBusy "$R0"
        ${endIf}
      ${endIf}
      ClearErrors
      Pop $R0
    FunctionEnd

    Function un.copilotMoveBack
      Exch $R0
      Rename "$PLUGINSDIR\old-install\$R0" "$INSTDIR\$R0"
      ClearErrors
      Pop $R0
    FunctionEnd

    # The uninstaller is the last in the list: while anything else is left it stays, so the removal can be repeated.
    Function un.copilotDelete
      Exch $R0
      ${if} $copilotBusy == ""
      ${orIf} $R0 != "${UNINSTALL_FILENAME}"
        Delete "$INSTDIR\$R0"
        ${if} ${FileExists} "$INSTDIR\$R0"
        ${andIf} $copilotBusy == ""
        # Started with _?= I run from this very file and cannot delete it.
        ${andIf} $EXEPATH != "$INSTDIR\$R0"
          StrCpy $copilotBusy "$R0"
        ${endIf}
      ${endIf}
      ClearErrors
      Pop $R0
    FunctionEnd
  !else
    Var copilotForeign

    # $copilotForeign: the first thing in $INSTDIR that is not Serotonin's, empty when Serotonin may be installed there.
    Function copilotCheckDir
      Push $R0
      Push $R1
      StrCpy $copilotForeign ""

      ReadRegStr $R0 HKCU "${INSTALL_REGISTRY_KEY}" InstallLocation
      ReadRegStr $R1 HKLM "${INSTALL_REGISTRY_KEY}" InstallLocation
      ${if} $R0 == $INSTDIR
      ${orIf} $R1 == $INSTDIR
        Goto done
      ${endIf}
      ${if} ${FileExists} "$INSTDIR\${APP_EXECUTABLE_FILENAME}"
      ${andIf} ${FileExists} "$INSTDIR\${UNINSTALL_FILENAME}"
      ${andIf} ${FileExists} "$INSTDIR\resources\app.asar"
        Goto done
      ${endIf}

      # An installation cut short leaves only our own names behind and may be finished.
      FindFirst $R0 $R1 "$INSTDIR\*.*"
      ${doWhile} $R1 != ""
        ${if} $R1 == "."
        ${orIf} $R1 == ".."
        !insertmacro copilotTopNames copilotIsOwn
        ${else}
          StrCpy $copilotForeign $R1
          ${exitDo}
        ${endIf}
        FindNext $R0 $R1
      ${loop}
      FindClose $R0

      done:
      ClearErrors
      Pop $R1
      Pop $R0
    FunctionEnd

    Function copilotDirPage
      # electron-builder adds this sub-folder on the next page, after which it would be too late to look.
      ${StrContains} $0 "${APP_FILENAME}" $INSTDIR
      ${if} $0 == ""
        StrCpy $INSTDIR "$INSTDIR\${APP_FILENAME}"
      ${endIf}
      Call copilotCheckDir
      ${if} $copilotForeign == ""
        Abort
      ${endIf}

      ${if} $LANGUAGE == 1049
        StrCpy $1 "Папка занята"
        StrCpy $2 "В папке $INSTDIR уже есть другие файлы (например, $copilotForeign).$\r$\n$\r$\nSerotonin ставится в отдельную папку. Нажмите «Назад» и выберите пустую папку или папку с прежней версией Serotonin."
      ${elseIf} $LANGUAGE == 1058
        StrCpy $1 "Папка зайнята"
        StrCpy $2 "У папці $INSTDIR вже є інші файли (наприклад, $copilotForeign).$\r$\n$\r$\nSerotonin встановлюється в окрему папку. Натисніть «Назад» і виберіть порожню папку або папку з попередньою версією Serotonin."
      ${elseIf} $LANGUAGE == 2052
        StrCpy $1 "文件夹已被占用"
        StrCpy $2 "文件夹 $INSTDIR 中已有其他文件（例如 $copilotForeign）。$\r$\n$\r$\nSerotonin 需要安装到单独的文件夹。请返回上一步，选择空文件夹或旧版 Serotonin 所在的文件夹。"
      ${elseIf} $LANGUAGE == 1045
        StrCpy $1 "Folder jest zajęty"
        StrCpy $2 "Folder $INSTDIR zawiera już inne pliki (na przykład $copilotForeign).$\r$\n$\r$\nSerotonin instaluje się w osobnym folderze. Wróć i wybierz pusty folder albo folder poprzedniej wersji Serotonin."
      ${else}
        StrCpy $1 "The folder is in use"
        StrCpy $2 "The folder $INSTDIR already contains other files (for example, $copilotForeign).$\r$\n$\r$\nSerotonin is installed into a folder of its own. Go back and choose an empty folder or the folder of an earlier Serotonin."
      ${endIf}
      !insertmacro MUI_HEADER_TEXT $1 ""
      nsDialogs::Create 1018
      Pop $0
      ${NSD_CreateLabel} 0 0 100% 100u $2
      Pop $0
      GetDlgItem $0 $HWNDPARENT 1
      EnableWindow $0 0
      nsDialogs::Show
    FunctionEnd

    Var copilotDesktop
    Var copilotMenu
    Var copilotStartup

    # The choices of the previous installation; the first one gets shortcuts and no start with Windows.
    Function copilotReadOptions
      StrCpy $copilotDesktop 1
      StrCpy $copilotMenu 1
      StrCpy $copilotStartup 0
      Push $0
      ReadRegStr $0 SHELL_CONTEXT "${INSTALL_REGISTRY_KEY}" DesktopShortcut
      ${if} $0 == "0"
        StrCpy $copilotDesktop 0
      ${endIf}
      ReadRegStr $0 SHELL_CONTEXT "${INSTALL_REGISTRY_KEY}" StartMenuShortcut
      ${if} $0 == "0"
        StrCpy $copilotMenu 0
      ${endIf}
      ReadRegStr $0 SHELL_CONTEXT "${COPILOT_RUN_KEY}" "${PRODUCT_NAME}"
      ${if} $0 != ""
        StrCpy $copilotStartup 1
      ${endIf}
      ClearErrors
      Pop $0
    FunctionEnd

    Function copilotOptionsPage
      ${if} ${isUpdated}
        Abort
      ${endIf}
      # Coming back to this page keeps what was ticked.
      ${if} $copilotDesktop == ""
        Call copilotReadOptions
      ${endIf}
      !insertmacro MUI_HEADER_TEXT "$(copilot_optTitle)" "$(copilot_optSubtitle)"
      nsDialogs::Create 1018
      Pop $0
      ${NSD_CreateCheckbox} 0 4u 100% 14u "$(copilot_optDesktop)"
      Pop $1
      ${NSD_SetState} $1 $copilotDesktop
      ${NSD_CreateCheckbox} 0 24u 100% 14u "$(copilot_optMenu)"
      Pop $2
      ${NSD_SetState} $2 $copilotMenu
      ${NSD_CreateCheckbox} 0 44u 100% 14u "$(copilot_optStartup)"
      Pop $3
      ${NSD_SetState} $3 $copilotStartup
      ${NSD_CreateLabel} 0 76u 100% 40u "$(copilot_optModels)"
      Pop $0
      ${NSD_SetFocus} $1
      nsDialogs::Show
    FunctionEnd

    Function copilotOptionsLeave
      ${NSD_GetState} $1 $copilotDesktop
      ${NSD_GetState} $2 $copilotMenu
      ${NSD_GetState} $3 $copilotStartup
    FunctionEnd

    # Neither after an update nor a second time, in the copy that is started with administrator rights.
    Function copilotWelcomePre
      ${if} ${isUpdated}
      ${orIf} ${UAC_IsInnerInstance}
        Abort
      ${endIf}
    FunctionEnd
  !endif
!macroend

!macro customWelcomePage
  !define MUI_PAGE_CUSTOMFUNCTION_PRE copilotWelcomePre
  !insertmacro MUI_PAGE_WELCOME
!macroend

!macro customInit
  ${if} ${Silent}
    Call copilotReadOptions
    Call copilotCheckDir
    ${if} $copilotForeign != ""
      SetErrorLevel 3
      Quit
    ${endIf}
  ${endIf}
!macroend

!macro customPageAfterChangeDir
  Page custom copilotDirPage
  Page custom copilotOptionsPage copilotOptionsLeave
!macroend

# electron-builder has made both shortcuts by now, or kept them as they were in an update.
!macro customInstall
  ${if} $copilotDesktop == 0
    WinShell::UninstShortcut "$newDesktopLink"
    Delete "$newDesktopLink"
  ${elseIfNot} ${FileExists} "$newDesktopLink"
  ${andIfNot} ${Silent}
    CreateShortCut "$newDesktopLink" "$appExe" "" "$appExe" 0 "" "" "${APP_DESCRIPTION}"
    WinShell::SetLnkAUMI "$newDesktopLink" "${APP_ID}"
  ${endIf}

  ${if} $copilotMenu == 0
    WinShell::UninstShortcut "$newStartMenuLink"
    Delete "$newStartMenuLink"
    StrCpy $launchLink "$appExe"
  ${elseIfNot} ${FileExists} "$newStartMenuLink"
  ${andIfNot} ${Silent}
    CreateShortCut "$newStartMenuLink" "$appExe" "" "$appExe" 0 "" "" "${APP_DESCRIPTION}"
    WinShell::SetLnkAUMI "$newStartMenuLink" "${APP_ID}"
  ${endIf}

  ${if} $copilotStartup == 1
    WriteRegStr SHELL_CONTEXT "${COPILOT_RUN_KEY}" "${PRODUCT_NAME}" '"$appExe" --background'
  ${else}
    DeleteRegValue SHELL_CONTEXT "${COPILOT_RUN_KEY}" "${PRODUCT_NAME}"
  ${endIf}

  WriteRegStr SHELL_CONTEXT "${INSTALL_REGISTRY_KEY}" DesktopShortcut "$copilotDesktop"
  WriteRegStr SHELL_CONTEXT "${INSTALL_REGISTRY_KEY}" StartMenuShortcut "$copilotMenu"
  ClearErrors
!macroend

# An update runs the old uninstaller too, and reads the start with Windows only before it.
!macro customUnInstall
  ${ifNot} ${isUpdated}
    DeleteRegValue SHELL_CONTEXT "${COPILOT_RUN_KEY}" "${PRODUCT_NAME}"
    ClearErrors
  ${endIf}
!macroend

# The user's own data goes only when they tick it; a silent removal and an update never touch it.
!define UNINSTALL_SECTION_NAME "$(copilot_unApp)"
!macro customUnInstallSection
  Section /o "un.$(copilot_unData)"
    SetShellVarContext current
    RMDir /r "$APPDATA\${COPILOT_DATA}"
  SectionEnd
!macroend

!macro customRemoveFiles
  StrCpy $copilotBusy ""
  ${if} ${isUpdated}
    # As in electron-builder: all the files move out, or none do and the update stops.
    CreateDirectory "$PLUGINSDIR\old-install"
    !insertmacro copilotDirs copilotMakeTemp
    !insertmacro copilotFiles copilotMoveOut
    ${if} $copilotBusy != ""
      DetailPrint "File is busy, aborting: $copilotBusy"
      !insertmacro copilotFiles copilotMoveBack
      Abort `Can't rename "$INSTDIR\$copilotBusy".`
    ${endIf}
  ${endIf}

  # Move out of $INSTDIR so it can be removed
  SetOutPath $TEMP
  !insertmacro copilotFiles copilotDelete
  ${ifNot} ${isUpdated}
  ${andIf} $copilotBusy != ""
    # Stopping here leaves the registry entries in place too; a silent uninstaller exits with 2.
    ${if} $LANGUAGE == 1049
      StrCpy $R0 "Не удалось удалить файл $INSTDIR\$copilotBusy: возможно, он занят другой программой. Закройте её и запустите удаление ещё раз."
    ${elseIf} $LANGUAGE == 1058
      StrCpy $R0 "Не вдалося видалити файл $INSTDIR\$copilotBusy: можливо, він зайнятий іншою програмою. Закрийте її та запустіть видалення ще раз."
    ${elseIf} $LANGUAGE == 2052
      StrCpy $R0 "无法删除文件 $INSTDIR\$copilotBusy，它可能正被其他程序使用。请关闭该程序，然后重新卸载。"
    ${elseIf} $LANGUAGE == 1045
      StrCpy $R0 "Nie można usunąć pliku $INSTDIR\$copilotBusy: może go używać inny program. Zamknij ten program i odinstaluj ponownie."
    ${else}
      StrCpy $R0 "Could not delete $INSTDIR\$copilotBusy: another program may be using it. Close that program and uninstall again."
    ${endIf}
    Abort "$R0"
  ${endIf}
  !insertmacro copilotDirsDeepFirst copilotRemoveDir
  RMDir "$INSTDIR"
!macroend
