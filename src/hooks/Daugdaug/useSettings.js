// useSettings: the saved settings, and a function to save new ones.
import { useState } from 'react'
import { loadSettings, storeSettings } from '../../utils/Daugdaug/settings.js'

function useSettings() {
  const [settings, setSettings] = useState(loadSettings)

  function saveSettings(next) {
    storeSettings(next)
    setSettings(next)
  }

  return { settings, saveSettings }
}

export default useSettings;