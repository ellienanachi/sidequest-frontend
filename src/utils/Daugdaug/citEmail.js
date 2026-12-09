//checks if account is from cit
export const CIT_EMAIL_ERROR = 'Use your CIT-U email (it ends in @cit.edu).'

export function isCitEmail(email){
    return email.trim().toLowerCase().endsWith('@cit.edu');
}