const requestHandler= require('./requesthandler');
const _       = require('lodash');
var constants 			= require("./constants");
const Configstore= require('configstore');
const conf 		= new Configstore(constants.HARBORMASTER);
const Status 	= require("./status");
var util 				= require('util');

const self = module.exports = {

	// handles checking the local configuration storage if the token exists in it, if so
	// the user has already been authenticated. For added security, the discovered key should
	// then be authenticated against the back end
	authenticated: () => {
		//conf.set(constants.HARBORMASTER_TOKEN, null); // for testing only to reset to retest authentication
		var token = conf.get(constants.HARBORMASTER_TOKEN);
		if( token == null ) 	
			return false;
		else 
			return true;
	},
	userInfo: () => {
		return new Promise(async function(resolve, reject) {
			const endpoint  = "findUserByToken"
			const body      = {
				internalIdentifier: conf.get("harbormaster.token")
			}

			return requestHandler.handleRequest( endpoint, body, function(err, data) {
				if ( err ) {
					reject( err );
				} else if ( data != null ){
					resolve(data);
				}
			});
		});
	},
	
	getToken : () => {
		   return conf.get(constants.HARBORMASTER_TOKEN);
	},

	storeToken : (token) => {
		conf.set(constants.HARBORMASTER_TOKEN, token);
	},

    getUserId: () => {
             		   return conf.get(constants.USER_ID);
    },

	storeUserId : (userId) => {
		conf.set(constants.USER_ID, userId);
	},

	authenticateWithGitHub : () => {

		return new Promise(function(resolve, reject) {
			const endpoint = "initiateDeviceAuthentication";
			const body = {};

			requestHandler.handleRequest(endpoint, body, function(err, data) {

				if (err) {
					return reject(
						util.format(constants.GITHUB_LOGIN_ERROR, err.message)
					);
				}

				const deviceCode = data.device_code;
				const expiresAt = Date.now() + (data.expires_in * 1000);

				let interval = data.interval * 1000;

				// Notify the user
				console.log("\nTo authenticate Harbormaster:\n");
				console.log("GitHub URL: " + data.verification_uri);
				console.log("User Code:  " + data.user_code);

				console.log("\nVisit the GitHub URL and enter the User Code.");
				console.log("\nWaiting for authorization...\n");

				function poll() {

					if (Date.now() >= expiresAt) {
						return reject("GitHub authentication has expired.");
					}

					const endpoint = "pollDeviceAuthentication";
					const body = {
						deviceCode: encodeURIComponent(deviceCode)
					}

					requestHandler.handleRequest(endpoint, body, function(err, data) {

						if (err) {
							return reject(
								util.format(constants.GITHUB_LOGIN_ERROR, err.message)
							);
						}

						if (data.authenticated) {

							console.log("Authentication successful.");    try {

								self.storeToken(data.gitHubUser.internalIdentifier);
								self.storeUserId(data.gitHubUser.identity.id);

								console.log("Authentication successful.");

								return resolve(data);

							} catch (err) {

								return reject(err);
							}

						} else if (data.error === "authorization_pending") {

							setTimeout(poll, interval);

						} else if (data.error === "slow_down") {

							interval += 5000;

							setTimeout(poll, interval);

						} else if (data.error === "expired_token") {

							return reject("GitHub authentication has expired.");

						} else if (data.error === "access_denied") {

							return reject("GitHub authentication was denied.");

						} else {

							return reject(
								data.error_description ||
								data.error ||
								"Unexpected GitHub authentication response."
							);
						}

					});
				}

				// Initiate the first polling request after the interval
				setTimeout(poll, interval);

			});
		});
	},
}

