export const CONFIG = {
    region: 'PUT_REGION_HERE',
    
    cognitoUserPoolID: 'PUT_ID_HERE',
    cognitoAppClientID: 'PUT_ID_HERE',

    // include https://
    S3ObjectDataEndpoint: 'PUT_API_ENDPOINT_HERE',

    // include https://
    websiteURL: 'PUT_CLOUDFRONT_DOMAIN_NAME_HERE',
} as const;
