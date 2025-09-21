export const environment = {
    production: true,
    serverUrl: 'https://ocom-api-pp.orange.bf',
    //serverUrl: 'http://10.242.33.221:32000',
    logoutUrl:'http://172.20.107.210:30022/',
    keycloak: {
        // Url of the Identity Provider
       // issuer: 'http://cnp-robin-prod1.ocitnetad.ci:30502',
       issuer: 'https://ocom-keycloak-pp.orange.bf/',
        // Realm
        realm: 'random',
        clientId: 'random-frontend-cli',

      },
  };


