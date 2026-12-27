# electron-builder names the installation folder after the .exe, and a QA build keeps the .exe name of a release.
!undef APP_FILENAME
!define APP_FILENAME "Serotonin QA"
!define COPILOT_DATA "serotonin-qa"
!include "${BUILD_RESOURCES_DIR}\installer.nsh"
