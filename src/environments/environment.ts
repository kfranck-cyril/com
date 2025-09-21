// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false  ,
   //serverUrl: 'http://10.240.38.37:32000',
   serverUrl: 'http://10.242.33.221:32000', 
   logoutUrl:'http://10.240.38.37:32002/',
  keycloak: {
    // Url of the Identity Provider
   // issuer: 'http://cnp-robin-prod1.ocitnetad.ci:30502',
   issuer: 'http://10.240.38.37:30502/', 
    // Realm
    realm: 'random',
    clientId: 'random-frontend-cli',
    
  },
};


