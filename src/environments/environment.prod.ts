export const environment = {
  production: true ,
  serverUrl: 'https://random-oci-api.ocitnetad.ci',
  logoutUrl:'https://random-oci.ocitnetad.ci/',
  keycloak: {
    // Url of the Identity Provider
   // issuer: 'http://cnp-robin-prod1.ocitnetad.ci:30502',
   issuer: 'https://keycloak-galaxy.ocitnetad.ci/',
    // Realm
    realm: 'Random',
    clientId: 'random-frontend-cli',

  },
};
