# Prerequisites
**NOTE:** This documentation assumes that you are familiar with AWS and other technologies.
1. Make sure that you have the AWS CLI installed and that you are logged in with your credentials.
2. Have the AWS SAM CLI installed.
3. Make sure you have Node.js and NPM installed.
4. You must have an email verified with Amazon SES. Make sure your SES account is in production mode and not sandbox mode.

# Setup

1. Clone the repository to your local machine.
2. Open a terminal in your new local repository and run the following command to install dependencies:
   ```
   npm install
   ```
3. Open a terminal in the **backend-app/** directory. Then run the following commands to deploy the AWS infrastructure (NOTE: When the deploy command prompts you to set default configuration arguments you should give the responses shown in the image below along with the region you would like to deploy the app in and your own custom values for the CloudFormation parameters):
   ```
   sam build
   ```
   ```
   sam deploy --guided
   ```
<img width="802" height="410" alt="Screenshot 2026-12-21 at 11 50 02 AM" src="https://github.com/user-attachments/assets/55552958-b1e8-407d-947d-7f436e18f582" />

4. Next, open up **src/constants/Config.ts**. The file contains a few placeholder strings. Replace the placeholders with the appropriate values as indicated by the variable names (NOTE: For the API endpoint get the invoke URL for the s3-object-data post method resource on the prod stage).
5. Finally, build the React app with the following command:
   ```
   npm run build
   ```
6. Copy all the contents inside the new **dist/** directory and upload them to the bucket that is named in the template.yaml file as "WebsiteBucket."
7. **Congratulations!** The app is now ready.

# How to Use

1. Go to the users area of your newly created Cognito user pool and click on create user. Put in the end user's email and copy the settings in the image below (**NOTE: The app has only been tested to work with these settings**):
<img width="1642" height="577" alt="image" src="https://github.com/user-attachments/assets/d3cdcf49-9dbf-4303-bc2e-97bd3774d43c" />

2. After creating the user click on the user's username in the console and then click edit on the user attributes section. Add the `custom:s3-prefix` attribute. Give it a value as you wish. The user will only be able to download files from S3 that **BEGIN** with the specified prefix.
3. Go to your newly created cloudfront distribution and copy the domain name into your browser to launch the app (NOTE: Using Chrome is highly recommended). The user will be directed through the authentication and download processes.
