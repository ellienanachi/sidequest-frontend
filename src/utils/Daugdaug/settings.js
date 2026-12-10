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

//Saved settings. Not saved settings uses the default
export function loadSettings(){
    const saved = localStorage.getItem(STORAGE_KEY)
    
    if(saved === null){
        return DEFAULT_SETTINGS
    }

    return {...DEFAULT_SETTINGS, ...JSON.parse(saved)}
}

export function applyTextApperance(settings){
    if(settings.textSize === 'large'){
        document.documentElement.style.fontSize = '112.5%';
    }
    else{
        document.documentElement.style.fontSize = '';
    }
}

export function storeSettings(settings){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    applyTextApperance(settings)
}