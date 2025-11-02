function generatePassword( length, useUppercase, useLowercase, useNumbers, useSymbols) {
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+[]{}|;:,.<>?';
    let allowedChars = '';
    let password = '';
    allowedChars += useUppercase ? uppercaseChars : '';
    allowedChars += useLowercase ? lowercaseChars : '';
    allowedChars += useNumbers ? numberChars : '';
    allowedChars += useSymbols ? symbolChars : '';
    if(length <=0){
        return 'Password length should be greater than 0';
    }
    if(allowedChars.length === 0){
        return 'At least one character type should be selected';
    }
    for(let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }
    return password;
}

const passwordLendth = 16;
const includeUppercase = true;
const includeLowercase = true;
const includeNumbers = true;
const includeSymbols = true;
const password = generatePassword(passwordLendth, includeUppercase, 
                                includeLowercase, includeNumbers, includeSymbols);
    
console.log(`Generated Password: ${password}`);