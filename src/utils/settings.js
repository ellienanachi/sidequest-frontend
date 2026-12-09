const STORAGE_KEY = 'sidequest-settings';

export const DEFAULT_SETTINGS = {
    questNotifications: true,
    messageNotifications: true,
    locationSuggestions: false,
    preferredLocation: '',
    profileVisible: true,
    showCompleted: true,
    preciseLocation: false,
    loginAlerts: true,
    textSize: 'normal',
}

export function loadSettings(){
    try{
        return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(STORAGE_KEY))}
    }
    catch{
        return DEFAULT_SETTINGS;
    }
}

export function applyTextApperance(settings){
    document.documentElement.style.fontSize = settings.textSize === 'large' ? '112.5%' : ''
}

export function storeSettings(settings){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    applyTextApperance(settings)
    window.dispatchEvent(new Event('sidequest-settings'))
}