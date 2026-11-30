const request 			= require('request');
var config 				= require('config');
var constants 			= require("./constants");
const Configstore 		= require('configstore');
const conf 				= new Configstore(constants.HARBORMASTER);
var util 				= require('util');

module.exports =  {

	handleRequest : (command, body, callback, msg ) => {

		const CLI         	= require('clui');
		const Spinner     			= CLI.Spinner;
		var status 		    = null;
		var outMsg					= msg == null ? command : msg;

        if (process.env.HM_CLI === "true") {
		    status = new Spinner(outMsg);
			status.start();
        }

		const token = conf.get(constants.HARBORMASTER_TOKEN);
		const headers = {
			"Content-Type": "application/json"
		};

		if (token) {
			headers["Authorization"] = "Bearer " + token;
		}

		request(
			{
				method: "POST",
				uri: self.endpoint() + "/" + command,
				headers: headers,
				json: body
				},
		(err, resp, data) => {

					if ( status != null )
						status.stop();

					if (resp.statusCode === 401) { // authorization error
						console.log(data.message);
						return( callback(null,"") );
					}console.log(  );

					if (!err && resp.statusCode == 200)
						return callback(null, data);
					else
						return callback(err, null);
				}
		);
	},
	
	asyncHandleRequest: (command, body) => {

		return new Promise(function(resolve, reject) {
			request(self.endpoint() + '/' + command + '?' + body, { json: true }, (err, resp, body) =>  {
				if (!err && resp.statusCode == 200 ) {
					resolve(body);
	            } else {
	            	reject(err);	            
				}
			});
		});
	},
	
	packageInput: (token, serviceRequestType ) => {
		return {"token" : token, "serviceRequestType" : serviceRequestType };
	},

	packageInputAddToken: (serviceRequestType ) => {
		return {"userId" : conf.get(constants.USER_ID), "serviceRequestType" : serviceRequestType };
	}	
}

function endpoint ()  {

	const conf = new Configstore(constants.HARBORMASTER);

	const platformUrl =
		process.env.PLATFORM_URL ||
		conf.get("endpoint") ||
		"http://platform.harbormaster.net";

	return platformUrl;
}
