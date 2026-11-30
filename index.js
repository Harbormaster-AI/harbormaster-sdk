#!/usr/bin/env node
process.env["NODE_CONFIG_DIR"] = __dirname + "/config/";

const user				    = require('./lib/user');
const modelHandler		    = require('./lib/modelhandler');
const blueprintHandler	    = require('./lib/blueprinthandler');
const resourceHandler	    = require('./lib/resourcehandler');
const archiveHandler	    = require('./lib/archivehandler');
const requestHandler	    = require('./lib/requesthandler');
const generateHandler	    = require('./lib/generatehandler');
const systemHandler	        = require('./lib/systemhandler');
const constants 		    = require("./lib/constants");
const Status 			    = require("./lib/status");
const status			    = new Status();
const Configstore 		    = require('configstore');


self = module.exports =  {

	logoff() {
		user.storeToken(null);
	},

    authenticated() {
        return user.authenticated();
    },


	authenticateWithGitHub : () => {

		return new Promise(function(resolve, reject) {
			user.authenticateWithGitHub()
				.then(function(result) {
					resolve(result);
				}).catch(err => reject(err));
		});

	},

	// -------------------------------------------------
	// Model Related Functions
	// -------------------------------------------------

	userInfo : () => {

		return new Promise(function(resolve, reject) {
			user.userInfo()
				.then(function(result) {
					resolve(result);
			}).catch(err => reject(err));
		});
	},

    endpoint : () => {

        const conf 				    = new Configstore(constants.HARBORMASTER);

        const platformUrl =
            process.env.PLATFORM_URL ||
            conf.get("endpoint") ||
            "http://platform.harbormaster.net";

        return platformUrl;
    },

	// -------------------------------------------------
	// Model Related Functions
	// -------------------------------------------------

	listModels : (filter, category, industry) => {
		return new Promise(function(resolve, reject) {
			modelHandler.list(filter, category, industry)
				.then(function(result) {
					resolve( result );
			}).catch(err => reject(err));
		});
	},

	deleteModel : (name) => {
		return new Promise(function(resolve, reject) {
			modelHandler.delete(name)
				.then(function(result) {
					resolve( result );
				}).catch(err => reject(err));
		});
	},

	uploadModel : (modelName, filePath) => {
		return new Promise(function(resolve, reject) {
			modelHandler.upload(modelName, filePath)
				.then(function(result) {
					resolve( result );
				}).catch(err => reject(err));
		});
	},

	validateModel : (filePath) => {
		return new Promise(function(resolve, reject) {
			modelHandler.validate(filePath)
				.then(function(result) {
					resolve( result );
				}).catch(err => reject(err));
		});
	},

	downloadModel : (modelName) => {
		return new Promise(function(resolve, reject) {
			modelHandler.download(modelName)
				.then(function(result) {
					resolve( result );
				}).catch(err => reject(err));
		});
	},


	modelIndustries : () => {
		return new Promise(function(resolve, reject) {
			modelHandler.industries()
				.then(function(result) {
					resolve( result );
			}).catch(err => reject(err));
		});
	},

	modelCategories : () => {
		return new Promise(function(resolve, reject) {
			modelHandler.categories()
				.then(function(result) {
					resolve( result );
			}).catch(err => reject(err));
		});
	},

	// -------------------------------------------------
	// Model Related Functions
	// -------------------------------------------------

	modelProfile : (name) => {
		return new Promise(function(resolve, reject) {
			modelHandler.profile(name)
				.then(function(result) {
					resolve( result );
			}).catch(err => reject(err));
		});
	},

	// -------------------------------------------------
	// Blueprint Related Functions
	// -------------------------------------------------
	
	listBlueprints  : (filter, category) => {
		
		return new Promise(function(resolve, reject) {
			blueprintHandler.list(filter, category)
				.then(function(result) {
					resolve(result);
			}).catch(err => reject(err));
		});
	},

	blueprintProfile : (name) => {
		return new Promise(function(resolve, reject) {
			blueprintHandler.profile(name)
				.then(function(result) {
					resolve( result );
			}).catch(err => reject(err));
		});
	},

	blueprintOptions : (name) => {
		return new Promise(function(resolve, reject) {
			blueprintHandler.options(name)
				.then(function(result) {
					resolve( result );
			}).catch(err => reject(err));
		});
	},

	// -------------------------------------------------
	// System Related Functions
	// -------------------------------------------------
	
	generateSystem : (yamlFilePath, inputOptions) => {
		return new Promise(function(resolve, reject) {
			generateHandler.generateSystem(yamlFilePath, inputOptions)
				.then(function(result) {
					resolve( result );
				}).catch(err => reject(err));
		});
	},

    listSystems: () => {
        return new Promise(function(resolve,reject) {
            systemHandler.list()
                .then(function(result) {
                    resolve( result );
                }).catch(err => reject(err));
        });
    },

    deleteSystem: (id) => {
        return new Promise(function(resolve,reject) {
            systemHandler.delete(id)
                .then(function(result) {
                    resolve( result );
                }).catch(err => reject(err));
        });
    },


	checkSystemCertification: ( certId ) => {
		return new Promise(function(resolve,reject) {
			systemHandler.checkCertification(certId)
				.then(function(result) {
					resolve( result );
				}).catch(err => reject(err));
		});
	},
	// -------------------------------------------------
	// Archive Related Functions
	// -------------------------------------------------
	
	listBuilds : (system_id) => {
		return new Promise(function(resolve, reject) {
			archiveHandler.listBuilds(system_id)
				.then(function(result) {
					resolve( result );
				}).catch(err => reject(err));
		});
	},
	
	downloadBuild : (system_id, build_id, output_file_path) => {
		archiveHandler.downloadApp(system_id, build_id, output_file_path)
			.then(function(result) {
				resolve( result );
			}).catch(err => reject(err));
	},
	
	deleteBuild : (system_id, build_id) => {
		return new Promise(function(resolve,reject) {
			archiveHandler.deleteApp(system_id, build_id)
				.then(function(result) {
					resolve( result );
				}).catch(err => reject(err));
		});
	},

}