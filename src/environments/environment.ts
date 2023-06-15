// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  // apiUrl: 'http://localhost:4000/api', 
  wpsEncryptKey: 'wpsang$#@$^@1wps',
  apiUrl: 'https://fishs.in/api',
  // apiMySqlUrl: 'https://fishs.in/api/mysql-api',
  stripeproducts : [
    { name : 'Short_Film_Meker', value : 1, productId  : "price_1McPQtSBFkzrKraMVOas1EN6"},
    { name : 'Director', value : 2, productId  : "price_1McPZHSBFkzrKraM8RqRLKjg"},
    { name : 'Director_Pro', value : 3, productId  : ""}
]
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
