const { build } = require('../package.json')

const NAME = 'Serotonin QA'

// The same package as a release except for the debugging port, under names nobody can publish by mistake. It is another
// program to the system, so installing it does not replace the release. Only the .exe name stays: scenarios start it.
module.exports = {
  ...build,
  appId: 'app.serotonin.qa',
  productName: NAME,
  // Electron names the data folder after productName, the installer its copy after name; both must not be the release's.
  extraMetadata: { qa: true, name: 'serotonin-qa', productName: 'serotonin-qa' },
  directories: { ...build.directories, output: 'release-qa' },
  nsis: {
    ...build.nsis,
    include: 'scripts/qa-installer.nsh',
    artifactName: 'Serotonin-QA-${version}.${ext}',
    uninstallDisplayName: NAME,
    shortcutName: NAME
  },
  dmg: { ...build.dmg, artifactName: 'Serotonin-QA-${version}-${arch}.${ext}' }
}
